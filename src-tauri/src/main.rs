// Lernhilfe Desktop: zeigt die Web-App und liest mit Piper (offline) vor.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use base64::Engine;
use std::io::{BufRead, BufReader, Write};
use std::path::PathBuf;
use std::process::{Child, ChildStdin, ChildStdout, Command, Stdio};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Mutex;
use tauri::Manager;

const VOICE: &str = "de_DE-thorsten-medium.onnx";

struct Piper {
    _child: Child,
    stdin: ChildStdin,
    stdout: BufReader<ChildStdout>,
}

#[derive(Default)]
struct TtsState(Mutex<Option<Piper>>);

static COUNTER: AtomicU64 = AtomicU64::new(0);

fn start_piper(res: PathBuf) -> Result<Piper, String> {
    let dir = res.join("piper");
    let exe = dir.join(if cfg!(windows) { "piper.exe" } else { "piper" });
    let model = res.join("voice").join(VOICE);
    if !exe.exists() || !model.exists() {
        return Err(format!("Piper oder Stimme fehlt ({} / {})", exe.display(), model.display()));
    }
    let mut cmd = Command::new(&exe);
    cmd.arg("--model")
        .arg(&model)
        .arg("--espeak_data")
        .arg(dir.join("espeak-ng-data"))
        .arg("--json-input")
        .arg("--output_dir")
        .arg(std::env::temp_dir())
        .current_dir(&dir)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::null());
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(0x0800_0000); // kein Konsolenfenster
    }
    let mut child = cmd.spawn().map_err(|e| format!("Piper startet nicht: {e}"))?;
    let stdin = child.stdin.take().ok_or("kein stdin")?;
    let stdout = BufReader::new(child.stdout.take().ok_or("kein stdout")?);
    Ok(Piper { _child: child, stdin, stdout })
}

fn synth(state: &TtsState, res: PathBuf, text: &str) -> Result<String, String> {
    let mut guard = state.0.lock().map_err(|_| "Sperre")?;
    if guard.is_none() {
        *guard = Some(start_piper(res)?);
    }
    let out = std::env::temp_dir().join(format!(
        "lernhilfe-{}-{}.wav",
        std::process::id(),
        COUNTER.fetch_add(1, Ordering::Relaxed)
    ));
    let line = serde_json::json!({ "text": text, "output_file": out.to_string_lossy() }).to_string();
    let result = (|| {
        let p = guard.as_mut().unwrap();
        p.stdin.write_all(line.as_bytes()).map_err(|e| e.to_string())?;
        p.stdin.write_all(b"\n").map_err(|e| e.to_string())?;
        p.stdin.flush().map_err(|e| e.to_string())?;
        let mut answer = String::new();
        let n = p.stdout.read_line(&mut answer).map_err(|e| e.to_string())?;
        if n == 0 {
            return Err("Piper wurde beendet".to_string());
        }
        let bytes = std::fs::read(&out).map_err(|e| format!("WAV fehlt: {e}"))?;
        let _ = std::fs::remove_file(&out);
        Ok(base64::engine::general_purpose::STANDARD.encode(bytes))
    })();
    if result.is_err() {
        *guard = None; // beim nächsten Mal neu starten
    }
    result
}

#[tauri::command]
async fn speak(app: tauri::AppHandle, text: String) -> Result<String, String> {
    let res = app.path().resource_dir().map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || {
        let state = app.state::<TtsState>();
        synth(&state, res, &text)
    })
    .await
    .map_err(|e| e.to_string())?
}

fn main() {
    tauri::Builder::default()
        .manage(TtsState::default())
        .invoke_handler(tauri::generate_handler![speak])
        .run(tauri::generate_context!())
        .expect("Lernhilfe konnte nicht starten");
}

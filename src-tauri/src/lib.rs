#[tauri::command]
fn login(username: String, password: String) -> Result<String, String> {
    if username == "bbm" && password == "bbm1234" {
        Ok("Login berhasil! Selamat datang, bbm.".to_string())
    } else {
        Err("Username atau password salah!".to_string())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![login])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

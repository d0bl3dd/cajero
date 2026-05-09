console.log("LOGIN OK");

const SUPABASE_URL = "https://TU_PROJECT.supabase.co";
const SUPABASE_KEY = "TU_ANON_KEY";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.getElementById("btnLogin").addEventListener("click", async () => {

    const cuenta = document.getElementById("cuenta").value.trim();
    const pin = document.getElementById("pin").value.trim();
    const mensaje = document.getElementById("mensaje");

    mensaje.innerText = "";

    const { data, error } = await client
        .from("usuarios")
        .select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (error) {
        mensaje.innerText = "Error de conexión con Supabase";
        return;
    }

    const user = data.find(u =>
        u.cuenta === cuenta && u.pin === pin
    );

    if (!user) {
        mensaje.innerText = "Cuenta o PIN incorrecto";
        return;
    }

    localStorage.setItem("usuario", JSON.stringify(user));

    window.location.href = "dashboard.html";
});
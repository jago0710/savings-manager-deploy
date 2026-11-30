import { useEffect, useRef, useState } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import ProfilePhoto from "../components/ProfilePhoto.jsx";
import useUser from "../hook/useUser";
import { updateUserDisplayName, updateUserPhoto } from "../firebase/auth";
import { resizeImageToDataUrl } from "../utils/profilePhoto.js";
import { applyTheme, getStoredTheme } from "../utils/theme.js";

export default function Settings(){

  const user = useUser();
  const fileInput = useRef(null);
  const [name, setName] = useState("");
  const [theme, setTheme] = useState(getStoredTheme);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setName(user.displayName ?? "");
  }, [user.displayName]);

  const runUpdate = async (update) => {
    setSaving(true);
    setError("");
    try {
      await update();
    } catch (e) {
      console.log("Error al actualizar el perfil: ", e);
      setError("No se pudo guardar. Inténtalo de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  const saveName = () => {
    const newName = name.trim();
    if (!newName || newName === user.displayName) return;
    runUpdate(() => updateUserDisplayName(newName));
  };

  const changePhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    runUpdate(async () => updateUserPhoto(await resizeImageToDataUrl(file)));
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    setTheme(nextTheme);
  };

  return(
        <>
        <div className="sm:grid md:flex">
          <Navbar page="CONFIGURACIÓN" />
          <div className="md:ml-67 bg-gray-50 w-full h-[calc(100vh-74px)]">
            <Header title="CONFIGURACIÓN"></Header>
            <div className="mt-15 bg-gray-200 md:mt-0 w-full h-screen flex">
              <div class="m-2 md:mt-2 bg-white border h-[calc(100%-65px)] md:h-[calc(100vh-89px)] w-full border-gray-200 rounded-md p-5 flex flex-col gap-3 justify-center items-center text-xl md:text-3xl text-gray-500">
                <ProfilePhoto src={user.photoURL} alt="Perfil" className="h-24 w-24 rounded-full" />
                <p>{user.email}</p>
                <input ref={fileInput} type="file" accept="image/*" hidden onChange={changePhoto} />
                <Button label="Cambiar foto" icon="pi pi-camera" severity="secondary" outlined disabled={saving} onClick={() => fileInput.current.click()} />
                <div className="flex gap-2 w-full max-w-md text-base">
                  <InputText className="flex-1" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" />
                  <Button label="Guardar" icon="pi pi-check" disabled={saving || !name.trim() || name.trim() === user.displayName} onClick={saveName} />
                </div>
                <Button label={theme === "dark" ? "Modo claro" : "Modo oscuro"} icon={theme === "dark" ? "pi pi-sun" : "pi pi-moon"} severity="secondary" outlined onClick={toggleTheme} />
                {error && <p className="text-base text-red-500">{error}</p>}
              </div>
            </div>
          </div>
        </div>
      </>
    )
}
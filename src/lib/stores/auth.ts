import { writable } from "svelte/store";
export interface User {
    id: string;
    name: string;
    email: string;
}
interface AuthState {
    user: User | null;
    loading: boolean;
}

function createAuth() {
    const { subscribe, set, update } = writable<AuthState>({
        user: null,
        loading: false,
    });
    function init() {
        if (typeof localStorage === "undefined") return;
        const saved = localStorage.getItem("eato-user");
        if (saved)
            try {
                update((s) => ({ ...s, user: JSON.parse(saved) }));
            } catch {}
    }
    async function signin(email: string, _password: string) {
        update((s) => ({ ...s, loading: true }));
        await new Promise((r) => setTimeout(r, 800));
        const user: User = { id: "1", name: email.split("@")[0], email };
        if (typeof localStorage !== "undefined")
            localStorage.setItem("eato-user", JSON.stringify(user));
        set({ user, loading: false });
        return { success: true };
    }
    async function signup(name: string, email: string, _password: string) {
        update((s) => ({ ...s, loading: true }));
        await new Promise((r) => setTimeout(r, 800));
        const user: User = { id: Date.now().toString(), name, email };
        if (typeof localStorage !== "undefined")
            localStorage.setItem("eato-user", JSON.stringify(user));
        set({ user, loading: false });
        return { success: true };
    }
    function signout() {
        if (typeof localStorage !== "undefined")
            localStorage.removeItem("eato-user");
        set({ user: null, loading: false });
    }
    async function forgotPassword(_email: string) {
        await new Promise((r) => setTimeout(r, 800));
        return { success: true };
    }
    return { subscribe, init, signin, signup, signout, forgotPassword };
}
export const auth = createAuth();

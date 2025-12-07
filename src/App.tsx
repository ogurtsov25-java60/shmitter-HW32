import { useState } from "react";
import "./App.css";
import Navigation from "./components/Navigation.tsx";
import Body from "./components/Body.tsx";
import { ShmitterContext } from "./utils/context.ts";
import type { User, Stats } from "./utils/context.ts";

function App() {
    const [user, setUser] = useState<User>({
        avatar: "https://gravatar.com/avatar/000?d=monsterid",
        name: "Monster",
    });

    const [stats, setStats] = useState<Stats>({
        followers: 42,
        following: 12,
    });

    const changeAvatar = (url: string) => {
        setUser((user) => ({
            ...user,
            avatar: url || user.avatar,
        }));
    };

    const changeName = (name: string) => {
        setUser((user) => ({
            ...user,
            name: name || user.name,
        }));
    };

    const changeStats = (value: number, key: keyof Stats) => {
        setStats({...stats, [key]: (stats[key] > 0) ? stats[key] + value : Math.max(value, 0)})
    }

    return (
        <div className={'app'}>
            <ShmitterContext value={{
                user, stats, changeAvatar, changeStats, changeName
            }}>
                <Navigation/>
                <Body/>
            </ShmitterContext>
        </div>
    )
}

export default App;

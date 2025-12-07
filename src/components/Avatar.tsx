import { useContext } from "react";
import { ShmitterContext } from "../utils/context";

interface Props {
    size?: string;
}

const Avatar = ({ size }: Props) => {
    const context = useContext(ShmitterContext);
    if (!context) {
        throw new Error("error");
    }
    const { user, changeAvatar, changeName } = context;
    return (
        <img
            onClick={() => {
                const url = prompt("Enter a new avatar URL");
                if (url) {
                    changeAvatar(url);
                }
            }}
            onContextMenu={(e) => {
                e.preventDefault();
                const name = prompt("Enter a new name");
                if (name) {
                    changeName(name);
                }
            }}
            className={`user-avatar ${size ??''}`}
            src={user.avatar}
            alt={user.name}
        />
    );
};

export default Avatar;
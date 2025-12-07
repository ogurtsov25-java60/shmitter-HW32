import Avatar from "./Avatar";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context";

const Stats = () => {
    const context = useContext(ShmitterContext);
    if (!context) return null;
    const {user, stats, changeStats} = context;
    return (
        <div className="user-stats">
            <div>
                <Avatar/>
                {user.name}
            </div>

            <div className="stats">
                <div onClick={() => changeStats(1, 'followers')}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        changeStats(-1, 'followers');
                    }}>Followers: {stats.followers}
                </div>

                <div onClick={() => changeStats(1, 'following')}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        changeStats(-1, 'following');
                    }}>Following: {stats.following}
                </div>
            </div>
        </div>
    );
};

export default Stats;
import React from "react";
import myFriend from "../assets/my-friends.json";
import { Link, Outlet } from "react-router-dom";

const Contact = () => {
  return (
    <div className="h-[90vh] text-4xl bg-cyan-500 flex justifu-center items-center gap-5">
      <ul>
        {myFriend.map((friend) => (
          <li className="mb-5" key={friend.id}>
            <Link to={`${friend.id}`}>{friend.name}</Link>
          </li>
        ))}
      </ul>

      <Outlet />
    </div>
  );
};

export default Contact;

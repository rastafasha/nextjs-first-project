"use client";
import Link from "next/link";

function Users({ users }) {
  if (!users || users.length === 0) {
    return <p className="text-center text-gray-500">No users found.</p>;
  }

  return (
    <ul className="flex justify-between">
      {users.map((user) => (
        <Link href={`/users/${user.id}`} key={user.id}>
          <li
            className="bg-slate-400 p-4 m-2 rounded-md text-black  cursor-pointer hover:bg-slate-500 transition-colors"
            onClick={() => {}}
          >
            <div>
              <img
                src={user.avatar}
                alt={user.first_name}
                className="rounded-full w-16 h-16 mb-2"
              />
              <h5 className="font-bold">
                {user.id} {user.first_name} {user.last_name}
              </h5>
              <p className="text-slate-200">email: {user.email}</p>
            </div>
          </li>
        </Link>
      ))}
    </ul>
  );
}

export default Users;

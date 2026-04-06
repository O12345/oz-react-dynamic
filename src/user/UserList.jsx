import { useEffect, useState } from "react";
import User from "./User";

export default function UserList() {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        console.log(res.ok);
        console.log(res);
        if (!res.ok) throw new Error("데이터를 불러오는데 실패했습니다.");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error(error);
        setIsError(true);
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div>
      {isLoading ? (
        <p>로딩 중...</p>
      ) : isError ? (
        <p>에러가 발생했습니다. {errorMessage}</p>
      ) : users.length > 0 ? (
        users.map((user) => <User key={`user-item-${user.id}`} user={user} />)
      ) : (
        <p>사용자 정보 없음</p>
      )}
    </div>
  );
}

import { useState } from "react";

function PostList() {
  const [posts, setPosts] = useState(["글1", "글2", "글3", "글4"]);

  const handleAddPost = () => {
    // 하드코딩
    // setPosts([...posts, "글5"]);
    // 동적으로 추가
    setPosts((prev) => [...prev, `글${prev.length + 1}`]);
  };

  return (
    <>
      <button onClick={handleAddPost}>데이터 추가</button>
      <ul>
        {posts.length === 0 && <p>데이터가 없습니다.</p>}
        {posts.length > 0 &&
          posts.map((p, idx) => <li key={`post-item-${idx}`}>{p}</li>)}
      </ul>
    </>
  );
}

export default PostList;

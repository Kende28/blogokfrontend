import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";

export interface Blog {
  id: number;
  title: string;
  content: string;
  published: boolean
  author: User;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
}

export function BlogsComponent() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:7777/blogs");
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <>
      <Table>
        <thead>
          <tr>
            <th>Cím</th>
            <th>Tartalom</th>
            <th>Szerző</th>
            <th>Létrehozva</th>
            <th>Megváltoztatva</th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((blog) => (
            blog.published? 
              <tr key={blog.id}>
              <td>{blog.title}</td>
              <td>{blog.content}</td>
              <td>{blog.author.username}</td>
              <td>{blog.created_at}</td>
              <td>{blog.updated_at}</td>
              </tr>
              : ""
            ))}
        </tbody>
      </Table>
    </>
  );
}

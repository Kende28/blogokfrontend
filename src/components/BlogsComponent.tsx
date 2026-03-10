import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";

interface Blogs {
  id: number;
  title: string;
  content: string;
  author: string | null;
  created_at: Date;
  updated_at: Date;
}

export function BlogsComponent() {
  const [blogs, setBlogs] = useState<Blogs[]>([]);

  const fetchBlogs = async () => {
    const res = await fetch("http://localhost:7777/")
    setBlogs();
  };

  useEffect(() => {
    fetchBlogs()
  }, [])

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
            <tr key={blog.id}>
              <td>{blog.title}</td>
              <td>{blog.content}</td>
              <td>{blog.author ? blog.author : "Ismeretlen felhasználó"}</td>
              <td>
                {blog.created_at.getFullYear +
                  "." +
                  blog.created_at.getMonth +
                  "." +
                  blog.created_at.getDay}
              </td>
              <td>
                {blog.updated_at.getFullYear +
                  "." +
                  blog.updated_at.getMonth +
                  "." +
                  blog.updated_at.getDay}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

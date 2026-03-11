import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import type { Blog } from "./BlogsComponent";

export function ModeratorComponent() {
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

  const handleChange = async (id: number, published: boolean) => {
    try {
      if (published) {
        const res = await fetch(
          `http://localhost:7777/blogs/${id}/change_notpublished`,
          {
            method: "PATCH",
          },
        );
        if (res.ok) {
          fetchBlogs();
        }
      }
      else if (!published) {
        const res = await fetch(
          `http://localhost:7777/blogs/${id}/change_published`,
          {
            method: "PATCH",
          },
        );
        if (res.ok) {
          fetchBlogs();
        }
      }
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
            <th>Publikálva</th>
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
              <td>
                {blog.published ? "Igen" : "Nem"}
                <div
                  onClick={() => handleChange(blog.id, blog.published)}
                  style={{ cursor: "pointer" }}
                >
                  ⚙️
                </div>
              </td>
              <td>{blog.author.username}</td>
              <td>{blog.created_at}</td>
              <td>{blog.updated_at}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

import { useEffect, useState } from "react";
import { Button, Form, Row, Table } from "react-bootstrap";
import type { Blog, User } from "./BlogsComponent";

export function AdminComponent() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [changeFormState, setChangeFormState] = useState({
    id: 0,
    title: "",
    content: "",
    published: true,
    author: { id: 0, username: "" },
  });
  const [createFormState, setCreateFormState] = useState({
    title: "",
    content: "",
    userId: 1,
  });

  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:7777/blogs");
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:7777/user");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:7777/blogs/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchBlogs();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSetChangeForm = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:7777/blogs/${id}`);
      const data = await res.json();
      setChangeFormState(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = async (e) => {
    e.preventDefault();
    try {
      const resBlog = await fetch(
        `http://localhost:7777/blogs/${changeFormState.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: changeFormState.title,
            content: changeFormState.content,
            published: changeFormState.published,
          }),
        },
      );
      const resUser = await fetch(
        `http://localhost:7777/user/${changeFormState.author.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: changeFormState.author.username,
          }),
        },
      );

      if (resBlog.ok && resUser.ok) {
        fetchBlogs();
        setChangeFormState({
          id: 0,
          title: "",
          content: "",
          published: true,
          author: { id: 0, username: "" },
        });
      } else {
        console.log("hiba");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreate = async () => {
    try {
      const res = await fetch("http://localhost:7777/user/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: createFormState.title,
          content: createFormState.content,
          authorId: createFormState.userId,
        }),
      });
      if (!res.ok) {
        alert("Hibás adatok");
      }

      fetchBlogs();
      setCreateFormState({
        title: "",
        content: "",
        userId: 1,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlogs();
    fetchUsers();
  }, []);

  return (
    <>
      <Table className="m-1">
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
              <td>{blog.published ? "Igen" : "Nem"}</td>
              <td>{blog.author.username}</td>
              <td>{blog.created_at}</td>
              <td>{blog.updated_at}</td>
              <td>
                <div
                  onClick={() => handleDelete(blog.id)}
                  style={{ cursor: "pointer" }}
                >
                  🗑️
                </div>
              </td>
              <td>
                <div
                  onClick={() => handleSetChangeForm(blog.id)}
                  style={{ cursor: "pointer" }}
                >
                  ⚙️
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Row xs={1} md={2} xl={3} className="m-1">
        <Form>
          <Form.Label>
            <h2>Módosítás</h2>
          </Form.Label>
          <Form.Group>
            <Form.Label>Cím</Form.Label>
            <Form.Control
              value={changeFormState.title}
              onChange={(e) =>
                setChangeFormState({
                  ...changeFormState,
                  title: e.target.value,
                })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Tartalom</Form.Label>
            <Form.Control
              value={changeFormState.content}
              onChange={(e) =>
                setChangeFormState({
                  ...changeFormState,
                  content: e.target.value,
                })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Publikálva</Form.Label>
            <Form.Check
              checked={changeFormState.published}
              onChange={(e) =>
                setChangeFormState({
                  ...changeFormState,
                  published: e.target.checked,
                })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Szerző</Form.Label>
            <Form.Control
              value={changeFormState.author.username}
              onChange={(e) =>
                setChangeFormState({
                  ...changeFormState,
                  author: {
                    ...changeFormState.author,
                    username: e.target.value,
                  },
                })
              }
            />
          </Form.Group>
          <br />
          <Form.Group>
            <Button onClick={(e) => handleChange(e)}>Módosítás</Button>
          </Form.Group>
        </Form>

        {/* elválasztó */}

        <Form>
          <Form.Label>
            <h2>Új Blog létrehozása</h2>
          </Form.Label>
          <Form.Group>
            <Form.Label>Cím</Form.Label>
            <Form.Control
              value={createFormState.title}
              onChange={(e) =>
                setCreateFormState({
                  ...createFormState,
                  title: e.target.value,
                })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Tartalom</Form.Label>
            <Form.Control
              value={createFormState.content}
              onChange={(e) =>
                setCreateFormState({
                  ...createFormState,
                  content: e.target.value,
                })
              }
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Szerző</Form.Label>
            <Form.Select
              value={createFormState.userId}
              onChange={(e) =>
                setCreateFormState({
                  ...createFormState,
                  userId: parseInt(e.target.value),
                })
              }
            >
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.username}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <br />
          <Form.Group>
            <Button onClick={(e) => handleCreate(e)}>Létrehozás</Button>
          </Form.Group>
        </Form>
      </Row>
    </>
  );
}

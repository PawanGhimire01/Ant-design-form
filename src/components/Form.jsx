import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Form, Input, Select, Button, Table, Modal, Space } from "antd";
import { useState, useEffect } from "react";
import { passwordStrength } from "check-password-strength";
import Password from "antd/es/input/Password";

const { Option } = Select;

export default function CreateForm() {
  const [form] = Form.useForm();
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("formData");
    if (saved) {
      const parsed = JSON.parse(saved);
      setData(Array.isArray(parsed) ? parsed : [parsed]);
    }
  }, []);

  const handleSpace = (e) => {
    if (e.code === "Space") {
      // This prevents the default action (like page scrolling)
      e.preventDefault();
      return null;
    }
  };

  const openCreateModal = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (key) => {
    const updatedData = data.filter((item) => item.key !== key);
    setData(updatedData);
    localStorage.setItem("formData", JSON.stringify(updatedData));
  };

  const onFinish = (values) => {
    let updatedData;

    if (editingRecord) {
      updatedData = data.map((item) =>
        item.key === editingRecord.key ? { ...item, ...values } : item,
      );
    } else {
      const newEntry = {
        key: Date.now(),
        ...values,
      };
      updatedData = [...data, newEntry];
    }

    setData(updatedData);
    localStorage.setItem("formData", JSON.stringify(updatedData));

    form.resetFields();
    setIsModalOpen(false);
    setEditingRecord(null);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
    form.resetFields();
  };

  // Table columns with Actions
  const columns = [
    { title: "SN", key: "sn", render: (_, __, index) => index + 1 },
    { title: "First Name", dataIndex: "fname", key: "fname" },
    { title: "Last Name", dataIndex: "lname", key: "lname" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Role", dataIndex: "role", key: "role" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => openEditModal(record)}>
            <EditOutlined />
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.key)}>
            <DeleteOutlined />
            {/* delete */}
          </Button>
        </Space>
      ),
    },
  ];
  const password = Form.useWatch("password", form);
  const strength = password ? passwordStrength(password) : "";

  console.log(strength);

  return (
    <>
      <div className="flex items-center justify-end">
        <Button type="primary" onClick={openCreateModal}>
          Create Account
        </Button>
      </div>
      <div className="max-w-2xl mx-auto">
        <Modal
          title={editingRecord ? "Edit User" : "Create User"}
          open={isModalOpen}
          onCancel={handleCancel}
          footer={null}
          mask={{
            closable: false,
          }}
        >
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <div className="grid grid-cols-2 gap-4">
              <Form.Item
                onKeyPress={handleSpace}
                className="font-bold"
                name="fname"
                label="First Name"
                getValueFromEvent={(e) => e.target.value.toUpperCase()}
                rules={[
                  { required: true },
                  { pattern: /^[A-Za-z]+$/, message: "Only letters allowed" },
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                className="font-bold"
                onKeyPress={handleSpace}
                name="lname"
                label="Last Name"
                getValueFromEvent={(e) => e.target.value.toUpperCase()}
                rules={[
                  { required: true },
                  { pattern: /^[A-Za-z]+$/, message: "Only letters allowed" },
                ]}
              >
                <Input />
              </Form.Item>
            </div>

            <Form.Item
              className="font-bold"
              onKeyPress={handleSpace}
              name="email"
              label="Email"
              rules={[
                { required: true },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              className="font-bold"
              name="password"
              label="Password"
              rules={[
                {
                  required: true,
                },
                { min: 8, message: "password should be atleast 8 character" },
              ]}
            >
              <Input.Password />
            </Form.Item>
            {password && <p>Password strength: {strength?.value}</p>}

            <Form.Item
              className="font-bold"
              name="confirm password"
              label="confirm Password"
              rules={[
                {
                  required: true,
                },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject("Passwords do not match");
                  },
                }),
              ]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item
              className="font-bold"
              name="role"
              label="Role"
              rules={[{ required: true }]}
            >
              <Select>
                <Option value="frontend">Frontend</Option>
                <Option value="backend">Backend</Option>
                <Option value="fullstack">Fullstack</Option>
              </Select>
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              {editingRecord ? "Update" : "Submit"}
            </Button>
          </Form>
        </Modal>
      </div>
      <Table
        getValueFromEvent={(e) => e.target.value.toUpperCase()}
        className="mt-6 font-bold-100"
        dataSource={data}
        columns={columns}
        pagination={false}
      />
    </>
  );
}

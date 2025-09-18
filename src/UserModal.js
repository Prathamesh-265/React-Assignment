import React from "react";
import { Modal, Form, Input, Button } from "antd";

function UserModal({ user, onClose, onSave }) {
  const [form] = Form.useForm();

  if (!user) return null;

  const handleFinish = (values) => {
    const updatedUser = {
      ...user,
      ...values,
      address: {
        ...user.address,
        street: values.street,
        suite: values.suite,
        city: values.city,
        zipcode: values.zipcode,
      },
      company: {
        ...user.company,
        name: values.companyName,
      },
    };
    onSave(updatedUser);
    Modal.success({ content: "User info updated successfully" });
    onClose();
  };

  return (
    <Modal
      open={true}
      onCancel={onClose}
      footer={null}
      title={`Edit - ${user.name}`}
    >
      <Form
        layout="vertical"
        form={form}
        initialValues={{
          name: user.name,
          email: user.email,
          phone: user.phone,
          website: user.website,
          street: user.address?.street,
          suite: user.address?.suite,
          city: user.address?.city,
          zipcode: user.address?.zipcode,
          companyName: user.company?.name,
        }}
        onFinish={handleFinish}
      >
        <Form.Item label="Name" name="name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, type: "email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item label="Phone" name="phone">
          <Input />
        </Form.Item>
        <Form.Item label="Website" name="website">
          <Input />
        </Form.Item>

        {/* Address Fields */}
        <Form.Item label="Street" name="street">
          <Input />
        </Form.Item>
        <Form.Item label="Suite" name="suite">
          <Input />
        </Form.Item>
        <Form.Item label="City" name="city">
          <Input />
        </Form.Item>
        <Form.Item label="Zipcode" name="zipcode">
          <Input />
        </Form.Item>

        {/* Company */}
        <Form.Item label="Company Name" name="companyName">
          <Input />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Save
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default UserModal;

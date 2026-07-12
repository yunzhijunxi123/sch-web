import React from "react";
import { Form, Card, Typography, message, Input, Button } from "antd";
import { loginUser } from "../utils/storage";

import Password from "antd/es/input/Password";

const { Title, Text } = Typography;

export default function Login({ onSwitchToRegister,onLoginSuccess}) {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    const result = loginUser(values.username,values.password)
    if(result.success){
        message.success("登录成功，欢迎访问")
        if(onLoginSuccess){
            //把登录用户的信息传递给父组件
            onLoginSuccess(result.user)
        }else{
            message.error(result.message)
        }
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        //最小高度为整个视口高度
        minHeight: "100vh",
        backgroundColor: "#105FA5",
      }}
    >
      <Card style={{ width: "400px" }}>
        {/* 标题区域 */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Title level={3} style={{ color: "#1a3c6e", marginBottom: 4 }}>
            哈尔滨理工大学
          </Title>
          {/* <Text type="secondary">登录账号</Text> */}
        </div>
        {/* 表单区域 */}
        <Form
          form={form}
          name="register"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >

          {/*用户名*/}
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input placeholder="用户名" />
          </Form.Item>

          {/*密码*/}
          <Form.Item
            name="password"
            rules={[
              { required: true, message: "请输入密码" },
              { min: 6, message: "密码不能少于6位" },
            ]}
          >
            <Input.Password placeholder="密码（不少于6位）" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              登录
            </Button>
          </Form.Item>

          <div style={{ textAlign: "center" }}>
            <Text>还没有账号？</Text>
            <Button
              type="link"
              onClick={onSwitchToRegister}
              style={{ padding: "4px" }}
            >
              前去注册
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
}

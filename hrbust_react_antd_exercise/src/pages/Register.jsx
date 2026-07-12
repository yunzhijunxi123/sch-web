import React from "react";
import { Form, Card, Typography, message,Input,Button} from "antd";
import { saveUser } from "../utils/storage";
import Password from "antd/es/input/Password";

const { Title, Text } = Typography;

export default function Register({onSwitchToLogin}) {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    const newUser = {
      username: values.username,
      password: values.password,
    };
    const result = saveUser(newUser);
    if (result.success) {
      message.success(result.message);
      //清空表单
      form.resetFields();
      setTimeout(() => {
        onSwitchToLogin()
      }, 1000);
    } else {
      message.error(result.message);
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
          {/* <Text type="secondary">注册账号</Text> */}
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
              { min:6, message: "密码不能少于6位" },
            ]}
          >
            <Input.Password placeholder="密码（不少于6位）"/>
          </Form.Item>

          {/*确认密码*/}
          <Form.Item
            name="confirmPassword"
            //检测密码变化
            dependencies={["password"]}
            rules={[
              { required: true, message: "请再次输入密码" },
              ({getFieldValue})=>({
                validator(_,value){
                    if(!value||getFieldValue("password")===value){
                        return Promise.resolve()
                    }
                    return Promise.reject(new Error("两次输入密码不一致"))
                }
              })
            ]}
          >
            <Input.Password placeholder="确认密码（不少于6位）"/>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
                注册
            </Button>
          </Form.Item>

          <div style={{textAlign:"center"}}>
            <Text>已有账号？</Text>
            <Button type="link" onClick={onSwitchToLogin} style={{padding:"4px"}}>
                返回登录
            </Button>
          </div>

        </Form>
      </Card>
    </div>
  );
}

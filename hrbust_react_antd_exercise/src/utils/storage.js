import { message } from "antd";

//从localhost中读取所有用户 返回数组
export function getUsers() {
  //从localStorage中取出key为"users"的值
  const usersJSON = localStorage.getItem("users");
  if (usersJSON) {
    //如果为真 将字符串转为数组
    return JSON.parse(usersJSON);
  }
  return [];
}

//注册时 保存新用户
export function saveUser(user) {
  //把已有的用户数组拿出来
  const users = getUsers();
  //检查用户名是否已经存在
  const exists = users.find((u) => {
    return u.username === user.username;
  });
  if (exists) {
    return { success: false, message: "该用户名已被注册" };
  } else {
    //不重复 则存入数组
    users.push(user);
    //"users"是键，JSON.stringify(users)是值
    localStorage.setItem("users", JSON.stringify(users));
    
    //注册成功后 在控制台输出所有用户
    console.log("当前注册的所有用户",users);
    
    return { success: true, message: "注册成功" };
  }
}

//登录时校验用户名或密码
export function loginUser(username, password) {
  const users = getUsers();
  const matched = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (matched) {
    // localStorage.setItem("currentUser",JSON.stringify(matched))
    return {
      success: true,
      message: "登录成功",
      user: matched,
    };
  }
  return {
    success: false,
    message: "用户名或密码错误",
  };
}

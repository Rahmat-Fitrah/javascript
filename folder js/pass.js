let username = 'admin';
let password = 'admin';
let status;

if (username == 'admin') {
    if (password == 'admin') {
        status = 'Successful login';
    } else {
        status = 'Wrong Password';
    }
}else {
    status = "Wrong Password";
}

console.log(status);
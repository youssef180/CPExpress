const express = require("express");

const app = express();

const port = 5000;

const verifTime = (req, res, next) => {
	const today = new Date();
	const currenTDay = today.getDay();
	const currentHour = today.getHours();

	if (
		currenTDay == 0 ||
		currenTDay == 6 ||
		currentHour < 9 ||
		currentHour > 17
	) {
		return res.sendFile(__dirname + "/Public/Closed.html");
	}

	next();
};

app.use(verifTime);

app.get("/", (req, res) => {
	res.sendFile(__dirname + "/Public/HomePage.html");
});
app.get("/Contact", (req, res) => {
	res.sendFile(__dirname + "/Public/ContactUs.html");
});
app.get("/Services", (req, res) => {
	res.sendFile(__dirname + "/Public/OurServices.html");
});

app.listen(port, console.log(`server is running on the port ${port}`));

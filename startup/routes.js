const express = require("express");
var bodyParser = require("body-parser");
const cors = require("cors");
const authRoute = require("../routes/auth.routes");

module.exports = function (app) {
  var whitelist = [
    "http://localhost:3000",
    "http://localhost:3003",
    "http://localhost:5004",
    "http://localhost:6001",
  ];
  var corsOptions = {
    function(origin, callback) {
      if (whitelist.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS :"));
      }
    },
    optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
  };

  app.use(bodyParser.json({ limit: "50mb" }));
  app.use(
    bodyParser.urlencoded({
      limit: "50mb",
      extended: true,
      parameterLimit: 50000,
    })
  );

  app.use(cors(corsOptions));
  app.use("/public", express.static("public"));

  /// One Development Admin Routes ///////////////////////////////////////////////////////////////////////
  const apiPrefix = "/api";
  const adminRoute = `${apiPrefix}/admin`;

  // console.log(adminRoute);

  app.use(`${adminRoute}/auth`, authRoute);
  
 //FrontEnd
 app.use(`${apiPrefix}/user`, authRoute);

  
  
};

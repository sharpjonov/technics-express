const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;

app.get("/technics", (req, res) => {
  res.json([
    {
      id: 1,
      name: `Монитор 23.8" Acer K240YB, Black (UM.QE0EE.B01)`,
      image: "https://i.ibb.co/Rk4XM9pX/acer-monitor.jpg",
      price: {
        usa: "123.99",
        rus: "10,063",
        uzb: "1,544,977",
      },
      specs: {
        panel: "VA",
        size: '23.8"',
        resolution: "1920×1080 Full HD",
        refresh_rate: "up to 75 Hz (VGA), 100 Hz (HDMI)",
        response_time: "1 ms (VRB)",
        brightness: "250 cd/m²",
        contrast_ratio: "100,000,000:1 dynamic",
      },
    },
    {
      id: 2,
      name: `Intel Core i5 10th Gen (Comet Lake / Ice Lake)`,
      image: "https://i.ibb.co/d46Tp86q/intel-core-i5.jpg",
      price: {
        usa: "189.99",
        rus: "15,400",
        uzb: "2,360,000",
      },
      specs: {
        cores: 6,
        threads: 12,
        base_clock: "2.9 GHz",
        turbo_clock: "4.3 GHz",
        cache: "12 MB Smart Cache",
        tdp: "65W",
        integrated_gpu: "Intel UHD Graphics 630",
        supported_ram: "DDR4-2933, up to 64GB",
        socket: "LGA1200",
      },
    },
  ]);
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portda ishlamoqda`);
});

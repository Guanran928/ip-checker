async function main() {
  fetch("https://ip.ny4.dev/api/v1/ip")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      document.getElementById("check-ny4-ip")!.innerHTML = data.ip;
      document.getElementById("check-ny4-location")!.innerHTML = [
        data.city,
        data.region,
        data.country,
        data.organization,
      ].join(", ");
    })
    .catch((error) => console.log("Error fetching IP SB data:", error));

  fetch("https://api.ip.sb/geoip")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      document.getElementById("check-ipsb-ip")!.innerHTML = data.ip;
      document.getElementById("check-ipsb-location")!.innerHTML = [
        data.city,
        data.region,
        data.country,
        data.isp,
      ].join(", ");
    })
    .catch((error) => console.log("Error fetching IP SB data:", error));

  fetch("https://api.ipapi.is/")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      document.getElementById("check-ipapiis-ip")!.innerHTML = data.ip;
      document.getElementById("check-ipapiis-location")!.innerHTML = [
        data.location.city,
        data.location.state,
        data.location.country,
        data.company.name,
      ].join(", ");
    })
    .catch((error) => console.log("Error fetching IP API IS data:", error));

  fetch("https://api-v3.speedtest.cn/ip")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      const v = data.data;
      document.getElementById("check-speedtestcn-ip")!.innerHTML = v.ip;
      document.getElementById("check-speedtestcn-location")!.innerHTML = [
        v.city,
        v.province,
        v.country,
        v.isp,
      ].join(", ");
    })
    .catch((error) => console.log("Error fetching Speedtest CN data:", error));
}

window.onload = main;

interface IPInfoSource {
  url: string;
  ip?: (data: any) => string;
  location: (data: any) => string[];
  ip_id: string;
  location_id: string;
}

const sources: IPInfoSource[] = [
  {
    url: "https://ip.ny4.dev/api/v1/ip",
    ip_id: "check-ny4-ip",
    location_id: "check-ny4-location",
    ip: (data) => data.ip,
    location: (data) => [
      data.country,
      data.region,
      data.city,
      data.organization,
    ],
  },
  {
    url: "https://api.ip.sb/geoip",
    ip_id: "check-ipsb-ip",
    location_id: "check-ipsb-location",
    ip: (data) => data.ip,
    location: (data) => [data.country, data.region, data.city, data.isp],
  },
  {
    url: "https://api.ipapi.is/",
    ip_id: "check-ipapi-ip",
    location_id: "check-ipapi-location",
    ip: (data) => data.ip,
    location: (data) => [
      data.location.country,
      data.location.state,
      data.location.city,
      data.company.name,
    ],
  },
  {
    url: "https://api-v3.speedtest.cn/ip",
    ip_id: "check-speedtestcn-ip",
    location_id: "check-speedtestcn-location",
    ip: (data) => data.data.ip,
    location: (data) => [
      data.data.country,
      data.data.province,
      data.data.city,
      data.data.isp,
    ],
  },
];

async function main(): Promise<void> {
  sources.forEach((source) => {
    fetch(source.url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (source.ip) {
          const ipElement = document.getElementById(source.ip_id);
          ipElement!.innerText = source.ip(data);
        }

        const locationElement = document.getElementById(source.location_id);
        if (locationElement) {
          locationElement.innerText = source
            .location(data)
            .filter((str) => str)
            .join(", ");
        }
      })
      .catch((error) => {
        console.error(`Error fetching data from ${source.url}:`, error);
        if (source.location_id) {
          const locationElement = document.getElementById(source.location_id);
          locationElement!.innerText = "Failed to load data.";
        }
      });
  });
}

document.addEventListener("DOMContentLoaded", main);

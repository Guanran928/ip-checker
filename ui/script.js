"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const [ny4, ipsb, speedtestcn, ipapiis] = yield Promise.allSettled([
            fetchAsync("https://ip.ny4.dev/api/v1/ip"),
            fetchAsync("https://api.ip.sb/geoip"),
            fetchAsync("https://api-v3.speedtest.cn/ip"),
            fetchAsync("https://api.ipapi.is/"),
        ]);
        if (ny4.status === "fulfilled") {
            updateDom("check-ny4-ip", ny4.value.ip);
            updateDom("check-ny4-location", [
                ny4.value.city,
                ny4.value.region,
                ny4.value.country,
                ny4.value.organization,
            ]);
        }
        else {
            updateDom("check-ny4-ip", "Fetch Failed");
            updateDom("check-ny4-location", "Fetch Failed");
            console.log("Fetch failed:", ny4.reason);
        }
        if (ipsb.status === "fulfilled") {
            updateDom("check-ipsb-ip", ipsb.value.ip);
            updateDom("check-ipsb-location", [
                ipsb.value.city,
                ipsb.value.region,
                ipsb.value.country,
                ipsb.value.isp,
            ]);
        }
        else {
            updateDom("check-ipsb-ip", "Fetch Failed");
            updateDom("check-ipsb-location", "Fetch Failed");
            console.log("Fetch failed:", ipsb.reason);
        }
        if (speedtestcn.status === "fulfilled") {
            updateDom("check-speedtestcn-ip", speedtestcn.value.data.ip);
            updateDom("check-speedtestcn-location", [
                speedtestcn.value.data.city,
                speedtestcn.value.data.province,
                speedtestcn.value.data.country,
                speedtestcn.value.data.isp,
            ]);
        }
        else {
            updateDom("check-speedtestcn-ip", "Fetch Failed");
            updateDom("check-speedtestcn-location", "Fetch Failed");
            console.log("Fetch failed:", speedtestcn.reason);
        }
        if (ipapiis.status === "fulfilled") {
            updateDom("check-ipapiis-ip", ipapiis.value.ip);
            updateDom("check-ipapiis-location", [
                ipapiis.value.location.city,
                ipapiis.value.location.state,
                ipapiis.value.location.country,
                ipapiis.value.company.name,
            ]);
        }
        else {
            updateDom("check-ipapiis-ip", "Fetch Failed");
            updateDom("check-ipapiis-location", "Fetch Failed");
            console.log("Fetch failed:", ipapiis.reason);
        }
    });
}
function fetchAsync(url) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return yield response.json();
        }
        catch (error) {
            console.log("Fetch error:", error);
            throw error;
        }
    });
}
function updateDom(elementId, content) {
    document.getElementById(elementId).innerHTML = Array.isArray(content)
        ? content.join(", ")
        : content;
}
window.onload = main;

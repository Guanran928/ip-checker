use anyhow::Result;
use axum::{
    extract::State,
    http::StatusCode,
    routing::post,
    Json, Router,
};
use axum_extra::response::ErasedJson;
use maxminddb::geoip2;
use serde::{Deserialize, Serialize};
use std::{env, net::IpAddr, str::FromStr, sync::Arc};

#[tokio::main]
async fn main() -> Result<()> {
    tracing_subscriber::fmt::init();

    let city_reader = maxminddb::Reader::open_readfile(
        env::var("IP_CHECKER_CITY_DB")?
    )?;
    let asn_reader = maxminddb::Reader::open_readfile(
        env::var("IP_CHECKER_ASN_DB")?
    )?;

    let app_state = AppState {
        city_reader: Arc::new(city_reader),
        asn_reader: Arc::new(asn_reader),
    };

    let app = Router::new().route("/api/v1/ip", post(root)).with_state(app_state);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();

    Ok(())
}

#[derive(Clone)]
struct AppState {
    city_reader: Arc<maxminddb::Reader<Vec<u8>>>,
    asn_reader: Arc<maxminddb::Reader<Vec<u8>>>,
}

async fn root(
    State(state): State<AppState>,
    Json(payload): Json<Input>,
) -> (StatusCode, ErasedJson) {
    let ip = match IpAddr::from_str(&payload.ip) {
        Ok(ip) => ip,
        Err(_) => {
            return (
                StatusCode::BAD_REQUEST,
                ErasedJson::pretty(ErrorBody { message: "Invalid IP address".to_owned() }),
            );
        }
    };

    if ip.is_unspecified() {
        return (
            StatusCode::BAD_REQUEST,
            ErasedJson::pretty(ErrorBody { message: "Got unspecified IP address".to_owned() }),
        );
    }
    if ip.is_loopback() {
        return (
            StatusCode::BAD_REQUEST,
            ErasedJson::pretty(ErrorBody { message: "Got loopback IP address".to_owned() }),
        );
    }
    if ip.is_multicast() {
        return (
            StatusCode::BAD_REQUEST,
            ErasedJson::pretty(ErrorBody { message: "Got multicast IP address".to_owned() }),
        );
    }

    match get_results(state, ip).await {
        Ok(data) => (
            StatusCode::OK,
            ErasedJson::pretty(serde_json::to_value(data).unwrap()),
        ),
        Err(_) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            ErasedJson::pretty(ErrorBody { message: "Something went wrong".to_owned() }),
        ),
    }
}

async fn get_results(state: AppState, ip: IpAddr) -> Result<Data> {
    let city: geoip2::City = state.city_reader.lookup(ip)?.ok_or_else(|| anyhow::anyhow!("City not found"))?;
    let asn: geoip2::Asn = state.asn_reader.lookup(ip)?.ok_or_else(|| anyhow::anyhow!("ASN not found"))?;

    let country = city
        .country
        .and_then(|c| c.names.as_ref()?.get("en").cloned())
        .unwrap_or_default();

    let region = city
        .subdivisions
        .and_then(|subs| subs.get(0)?.names.as_ref()?.get("en").cloned())
        .unwrap_or_default();

    let city_name = city
        .city
        .and_then(|ct| ct.names.as_ref()?.get("en").cloned())
        .unwrap_or_default();

    let asn_num = asn.autonomous_system_number;
    let org = asn.autonomous_system_organization.map(|s| s.to_string());

    Ok(Data {
        ip: ip.to_string(),
        country: country.to_string(),
        region: region.to_string(),
        city: city_name.to_string(),
        asn: asn_num,
        organization: org,
    })
}

#[derive(Deserialize)]
struct Input {
    ip: String,
}

#[derive(Serialize)]
struct Data {
    ip: String,
    country: String,
    region: String,
    city: String,
    asn: Option<u32>,
    organization: Option<String>,
}

#[derive(Serialize)]
struct ErrorBody {
    message: String,
}

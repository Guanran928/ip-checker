{ lib, buildGoModule }:

buildGoModule {
  pname = "ip-checker";
  version = "dev";

  src = ./api;

  vendorHash = "sha256-VvZcnTEgPXlAYEf2+2WZ2xlU4TWhTz+dBiA4j76GSvM=";

  meta = {
    homepage = "https://git.ny4.dev/nyancat/ip-checker";
    license = lib.licenses.mit;
    mainProgram = "ip-checker";
  };
}

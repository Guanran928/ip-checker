{ lib, buildGoModule }:

buildGoModule {
  pname = "ip-checker";
  version = "dev";

  src = ./.;

  vendorHash = null;

  meta = {
    homepage = "https://git.ny4.dev/nyancat/ip-checker";
    license = lib.licenses.mit;
    mainProgram = "ip-checker";
  };
}

{
  lib,
  buildGoModule,
  fetchPnpmDeps,
  nodejs,
  pnpm,
  pnpmConfigHook,
  stdenv,
}:
{
  api = buildGoModule {
    pname = "ip-checker-api";
    version = "dev";

    src = ./api;

    vendorHash = "sha256-VvZcnTEgPXlAYEf2+2WZ2xlU4TWhTz+dBiA4j76GSvM=";

    meta = {
      homepage = "https://github.com/Guanran928/ip-checker";
      license = lib.licenses.mit;
      mainProgram = "ip-checker";
    };
  };

  ui = stdenv.mkDerivation (finalAttrs: {
    pname = "ip-checker-ui";
    version = "dev";

    src = ./ui;

    nativeBuildInputs = [
      nodejs
      pnpm
      pnpmConfigHook
    ];

    pnpmDeps = fetchPnpmDeps {
      inherit (finalAttrs) pname version src;
      fetcherVersion = 4;
      hash = "sha256-r3CZgeggKoAu09HdfyH7/dUS6mRv2d+9tyB/dZGCTf0=";
    };

    buildPhase = ''
      runHook preBuild

      pnpm build

      runHook postBuild
    '';

    installPhase = ''
      runHook preInstall

      cp -r ./dist $out

      runHook postInstall
    '';

    meta = {
      homepage = "https://github.com/Guanran928/ip-checker";
      license = lib.licenses.mit;
    };
  });
}

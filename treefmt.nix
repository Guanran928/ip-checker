{
  projectRootFile = "flake.nix";

  programs = {
    deadnix.enable = true;
    gofmt.enable = true;
    nixfmt.enable = true;
    prettier.enable = true;
    statix.enable = true;
  };

  settings.formatter.prettier.excludes = [
    "ui/pnpm-lock.yaml"
  ];
}

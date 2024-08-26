{
  projectRootFile = "flake.nix";

  ### nix
  programs.deadnix.enable = true;
  programs.statix.enable = true;
  programs.nixfmt.enable = true;

  ### go
  programs.gofmt.enable = true;

  ### misc
  programs.prettier.enable = true;
}

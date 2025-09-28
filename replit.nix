{ pkgs }: {
  deps = [
    pkgs.ruby_3_3
    pkgs.nodejs_18
    pkgs.nodePackages.npm
    pkgs.bundler
  ];
}

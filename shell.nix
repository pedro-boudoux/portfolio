{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  buildInputs = [
    pkgs.nodejs_20
  ];
  shellHook = ''
    export PATH="$PWD/node_modules/.bin:$PATH"
    echo "Node.js $(node --version) ready!"
    echo "Run 'npm run dev' to start the development server"
  '';
}

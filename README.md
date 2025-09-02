npm install -g pkg
git clone https://github.com/YOUR_USERNAME/mac-agent.git
cd mac-agent
npm install

//make sure pakage.json file contains this
"bin": "agent.js",
"pkg": {
  "targets": [ "node18-win-x64" ]
}


//build and execute .exe
pkg . --output mac-agent.exe


You can verify that it's working by running:

./mac-agent.exe


Then visit:

http://localhost:4000/mac

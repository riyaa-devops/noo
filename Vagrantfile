Vagrant.configure("2") do |config|
  config.vm.box = "ubuntu/jammy64"

  config.vm.provision "shell", inline: <<-SHELL
    sudo apt update
    sudo apt install -y openjdk-17-jdk openssh-server
    sudo systemctl start ssh
    sudo systemctl enable ssh
    mkdir -p /home/vagrant/jenkins
    chmod 777 /home/vagrant/jenkins
  SHELL

  config.vm.define "master" do |master|
    master.vm.hostname = "master"
    master.vm.network "private_network", ip: "192.168.56.12"
  end

  config.vm.define "agent1" do |a|
    a.vm.hostname = "agent1"
    a.vm.network "private_network", ip: "192.168.56.13"
  end
end

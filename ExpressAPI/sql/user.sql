use nodeJs;
CREATE USER 'nodeusr'@'localhost' IDENTIFIED BY '<password>';
GRANT ALL PRIVILEGES ON `nodeJs`.* TO `nodeusr`@`localhost`;
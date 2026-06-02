-- MySQL dump 10.13  Distrib 8.0.46, for Linux (x86_64)
--
-- Host: localhost    Database: bonos_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `auth_group`
--

DROP TABLE IF EXISTS `auth_group`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_group` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_group`
--

LOCK TABLES `auth_group` WRITE;
/*!40000 ALTER TABLE `auth_group` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_group` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_group_permissions`
--

DROP TABLE IF EXISTS `auth_group_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_group_permissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `group_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_group_permissions_group_id_permission_id_0cd325b0_uniq` (`group_id`,`permission_id`),
  KEY `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` (`permission_id`),
  CONSTRAINT `auth_group_permissio_permission_id_84c5c92e_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`),
  CONSTRAINT `auth_group_permissions_group_id_b120cbf9_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_group_permissions`
--

LOCK TABLES `auth_group_permissions` WRITE;
/*!40000 ALTER TABLE `auth_group_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_group_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_permission`
--

DROP TABLE IF EXISTS `auth_permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_permission` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `content_type_id` int NOT NULL,
  `codename` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_permission_content_type_id_codename_01ab375a_uniq` (`content_type_id`,`codename`),
  CONSTRAINT `auth_permission_content_type_id_2f476e4b_fk_django_co` FOREIGN KEY (`content_type_id`) REFERENCES `django_content_type` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_permission`
--

LOCK TABLES `auth_permission` WRITE;
/*!40000 ALTER TABLE `auth_permission` DISABLE KEYS */;
INSERT INTO `auth_permission` VALUES (1,'Can add content type',1,'add_contenttype'),(2,'Can change content type',1,'change_contenttype'),(3,'Can delete content type',1,'delete_contenttype'),(4,'Can view content type',1,'view_contenttype'),(5,'Can add permission',2,'add_permission'),(6,'Can change permission',2,'change_permission'),(7,'Can delete permission',2,'delete_permission'),(8,'Can view permission',2,'view_permission'),(9,'Can add group',3,'add_group'),(10,'Can change group',3,'change_group'),(11,'Can delete group',3,'delete_group'),(12,'Can view group',3,'view_group'),(13,'Can add user',4,'add_user'),(14,'Can change user',4,'change_user'),(15,'Can delete user',4,'delete_user'),(16,'Can view user',4,'view_user'),(17,'Can add usuario',5,'add_usuario'),(18,'Can change usuario',5,'change_usuario'),(19,'Can delete usuario',5,'delete_usuario'),(20,'Can view usuario',5,'view_usuario'),(21,'Can add producto bono',6,'add_productobono'),(22,'Can change producto bono',6,'change_productobono'),(23,'Can delete producto bono',6,'delete_productobono'),(24,'Can view producto bono',6,'view_productobono'),(25,'Can add registro bono',7,'add_registrobono'),(26,'Can change registro bono',7,'change_registrobono'),(27,'Can delete registro bono',7,'delete_registrobono'),(28,'Can view registro bono',7,'view_registrobono');
/*!40000 ALTER TABLE `auth_permission` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_user`
--

DROP TABLE IF EXISTS `auth_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `password` varchar(128) NOT NULL,
  `last_login` datetime(6) DEFAULT NULL,
  `is_superuser` tinyint(1) NOT NULL,
  `username` varchar(150) NOT NULL,
  `first_name` varchar(150) NOT NULL,
  `last_name` varchar(150) NOT NULL,
  `email` varchar(254) NOT NULL,
  `is_staff` tinyint(1) NOT NULL,
  `is_active` tinyint(1) NOT NULL,
  `date_joined` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_user`
--

LOCK TABLES `auth_user` WRITE;
/*!40000 ALTER TABLE `auth_user` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_user_groups`
--

DROP TABLE IF EXISTS `auth_user_groups`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_user_groups` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `group_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_user_groups_user_id_group_id_94350c0c_uniq` (`user_id`,`group_id`),
  KEY `auth_user_groups_group_id_97559544_fk_auth_group_id` (`group_id`),
  CONSTRAINT `auth_user_groups_group_id_97559544_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`),
  CONSTRAINT `auth_user_groups_user_id_6a12ed8b_fk_auth_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_user_groups`
--

LOCK TABLES `auth_user_groups` WRITE;
/*!40000 ALTER TABLE `auth_user_groups` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_user_groups` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `auth_user_user_permissions`
--

DROP TABLE IF EXISTS `auth_user_user_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `auth_user_user_permissions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `permission_id` int NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `auth_user_user_permissions_user_id_permission_id_14a6b632_uniq` (`user_id`,`permission_id`),
  KEY `auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm` (`permission_id`),
  CONSTRAINT `auth_user_user_permi_permission_id_1fbb5f2c_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`),
  CONSTRAINT `auth_user_user_permissions_user_id_a95ead1b_fk_auth_user_id` FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `auth_user_user_permissions`
--

LOCK TABLES `auth_user_user_permissions` WRITE;
/*!40000 ALTER TABLE `auth_user_user_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `auth_user_user_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_content_type`
--

DROP TABLE IF EXISTS `django_content_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_content_type` (
  `id` int NOT NULL AUTO_INCREMENT,
  `app_label` varchar(100) NOT NULL,
  `model` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `django_content_type_app_label_model_76bd3d3b_uniq` (`app_label`,`model`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_content_type`
--

LOCK TABLES `django_content_type` WRITE;
/*!40000 ALTER TABLE `django_content_type` DISABLE KEYS */;
INSERT INTO `django_content_type` VALUES (3,'auth','group'),(2,'auth','permission'),(4,'auth','user'),(1,'contenttypes','contenttype'),(6,'models','productobono'),(7,'models','registrobono'),(5,'models','usuario');
/*!40000 ALTER TABLE `django_content_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `django_migrations`
--

DROP TABLE IF EXISTS `django_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `django_migrations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `app` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `applied` datetime(6) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `django_migrations`
--

LOCK TABLES `django_migrations` WRITE;
/*!40000 ALTER TABLE `django_migrations` DISABLE KEYS */;
INSERT INTO `django_migrations` VALUES (1,'contenttypes','0001_initial','2026-05-20 00:25:26.844807'),(2,'contenttypes','0002_remove_content_type_name','2026-05-20 00:25:27.013294'),(3,'auth','0001_initial','2026-05-20 00:25:28.040088'),(4,'auth','0002_alter_permission_name_max_length','2026-05-20 00:25:28.149710'),(5,'auth','0003_alter_user_email_max_length','2026-05-20 00:25:28.179497'),(6,'auth','0004_alter_user_username_opts','2026-05-20 00:25:28.192973'),(7,'auth','0005_alter_user_last_login_null','2026-05-20 00:25:28.288556'),(8,'auth','0006_require_contenttypes_0002','2026-05-20 00:25:28.294164'),(9,'auth','0007_alter_validators_add_error_messages','2026-05-20 00:25:28.307922'),(10,'auth','0008_alter_user_username_max_length','2026-05-20 00:25:28.424144'),(11,'auth','0009_alter_user_last_name_max_length','2026-05-20 00:25:28.538788'),(12,'auth','0010_alter_group_name_max_length','2026-05-20 00:25:28.568917'),(13,'auth','0011_update_proxy_permissions','2026-05-20 00:25:28.583950'),(14,'auth','0012_alter_user_first_name_max_length','2026-05-20 00:25:28.690574');
/*!40000 ALTER TABLE `django_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `productos_bono`
--

DROP TABLE IF EXISTS `productos_bono`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `productos_bono` (
  `id_producto` int NOT NULL AUTO_INCREMENT,
  `codigo` varchar(20) NOT NULL,
  `descripcion` longtext NOT NULL,
  `bono` decimal(10,2) NOT NULL,
  `activo` tinyint(1) NOT NULL,
  `fecha_actualizacion` datetime(6) NOT NULL,
  PRIMARY KEY (`id_producto`),
  UNIQUE KEY `codigo` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=92 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `productos_bono`
--

LOCK TABLES `productos_bono` WRITE;
/*!40000 ALTER TABLE `productos_bono` DISABLE KEYS */;
INSERT INTO `productos_bono` VALUES (1,'2623','*IBUPROFENO FARMANDINA SUSP 100MG/5ML X 90ML',5.00,1,'0000-00-00 00:00:00.000000'),(2,'2629','*LORATADINA FARMANDINA JARABE 5MG/5ML X 100ML',8.00,1,'0000-00-00 00:00:00.000000'),(3,'12018','*SILDENAFIL FARMANDINA TAB 100MG X 1',4.00,1,'0000-00-00 00:00:00.000000'),(4,'5281','ACLA-MED 600 POLVO P/SUSP 600/42.9MG X 100ML',5.00,1,'0000-00-00 00:00:00.000000'),(5,'1739','AF-INFANTIL GOTAS 30 ML.',5.00,1,'0000-00-00 00:00:00.000000'),(6,'1745','AINEZYL PEDIATRICO GOTAS 20ML',5.00,1,'0000-00-00 00:00:00.000000'),(7,'344','ALIGRIP AMPOLLA INY 120/50MG X 1',5.00,1,'0000-00-00 00:00:00.000000'),(8,'1749','AZERKYN TABLETA 500 MG X UNIDAD',3.00,1,'0000-00-00 00:00:00.000000'),(9,'7591','BACEFINEX POLVO P/SUSP 100/5ML X 50ML',15.00,1,'0000-00-00 00:00:00.000000'),(10,'7593','BACEFINEX TABLETAS 400MG X 5',25.00,1,'0000-00-00 00:00:00.000000'),(11,'5290','BACLOSEF SUSPENSION 250MG/5ML x 70ML',10.00,1,'0000-00-00 00:00:00.000000'),(12,'12771','BETASPORINA 1G/3.5ML TRIPACK',50.00,1,'0000-00-00 00:00:00.000000'),(13,'12255','BETASPORINA POLVO SOL INY IM x 1G',15.00,1,'0000-00-00 00:00:00.000000'),(14,'11133','CLEVIUM INY 50MG/2ML X 1 (CAJA DE 25)',5.00,1,'0000-00-00 00:00:00.000000'),(15,'11784','CLEVIUM SOL BEBIBLE SOBRES 25MG/10ML X 10',1.00,1,'0000-00-00 00:00:00.000000'),(16,'357','CLODEGEDERM CREMA TOPICA X 15 GRS',7.00,1,'0000-00-00 00:00:00.000000'),(17,'8845','DEXA-NERVISEL Iny Kit Pack',2.00,1,'0000-00-00 00:00:00.000000'),(18,'528','DEXA-NERVOSINAR AMPOLLAS X 1',10.00,1,'0000-00-00 00:00:00.000000'),(19,'13999','DEXKETOPROFENO 25MG TABLETAS X 1, ECOMED',0.50,1,'0000-00-00 00:00:00.000000'),(20,'2646','*SULTAMICILINA FARMANDINA TAB 375MG X 10',10.00,1,'0000-00-00 00:00:00.000000'),(21,'360','DIALIXONA INYECTABLE 1G x 1',10.00,1,'0000-00-00 00:00:00.000000'),(22,'3227','DIOSMIL TABLETAS 500MG x 30',10.00,1,'0000-00-00 00:00:00.000000'),(23,'531','DOLO-NERVOSINAR AMPOLLAS X 1',10.00,1,'0000-00-00 00:00:00.000000'),(24,'3440','DOLONEUROHEIDELG AMPOLLA 1ML/2ML x 1',5.00,1,'0000-00-00 00:00:00.000000'),(25,'11476','DOLONEUROHEIDELG AMPOLLA 1ML/2ML x TRIPACK',30.00,1,'0000-00-00 00:00:00.000000'),(26,'13799','ESO CAPSULAS 40MG x 15 X 2PACK',40.00,1,'0000-00-00 00:00:00.000000'),(27,'8889','EX-FLU TOS JARABE 120ML (ANTIGRIPAL)',3.00,1,'0000-00-00 00:00:00.000000'),(28,'365','EXACTOCIN JARABE X 120ML',5.00,1,'0000-00-00 00:00:00.000000'),(29,'12755','FARMAPRIN SUSPENSION X 100ML',5.00,1,'0000-00-00 00:00:00.000000'),(30,'5302','FIBRAPUR 400G',5.00,1,'0000-00-00 00:00:00.000000'),(31,'6154','FIXIBAC POLVO P/SUSP 100 MG/5ML X 60 ML.',15.00,1,'0000-00-00 00:00:00.000000'),(32,'533','FLAGEVAR TABLETAS 500MG X 4',5.00,1,'0000-00-00 00:00:00.000000'),(33,'3316','FLUCOLENE CAPSULAS 200MG X 1',10.00,1,'0000-00-00 00:00:00.000000'),(34,'2667','FOLY PLUS CAPSULAS 5MG X 30',10.00,1,'0000-00-00 00:00:00.000000'),(35,'10901','FOLY TONIC AMP BEBIBLES X 10',10.00,1,'0000-00-00 00:00:00.000000'),(36,'6157','FOLY TONIC INYECTABLE',15.00,1,'0000-00-00 00:00:00.000000'),(37,'6158','FOLY TONIC TABLETAS X 30',10.00,1,'0000-00-00 00:00:00.000000'),(38,'534','GRIPCOL-D JARABE x 120ML',5.00,1,'0000-00-00 00:00:00.000000'),(39,'2670','HEPATOFAR COMPRIMIDOS X 30',5.00,1,'0000-00-00 00:00:00.000000'),(40,'10885','INSTAFLAM SUSPENSION ORAL X 120ML',10.00,1,'0000-00-00 00:00:00.000000'),(41,'5359','MACROCID 200MG X 15 ML.',10.00,1,'0000-00-00 00:00:00.000000'),(42,'5360','MACROCID 200MG X 30 ML.',25.00,1,'0000-00-00 00:00:00.000000'),(43,'5362','MACROCID 500MG X 3 TAB.',10.00,1,'0000-00-00 00:00:00.000000'),(44,'5361','MACROCID 500MG X 5 TAB.',25.00,1,'0000-00-00 00:00:00.000000'),(45,'4953','MECUIDO X 1 COMPRIMIDO',15.00,1,'0000-00-00 00:00:00.000000'),(46,'374','MEMORITONIC FORTE H4 CAPSULAS x 30',5.00,1,'0000-00-00 00:00:00.000000'),(47,'375','MEMORITONIC FORTE JARABE X 240 ML',7.00,1,'0000-00-00 00:00:00.000000'),(48,'8977','NERVISEL 25.000 AMPOLLA KIT',2.00,1,'0000-00-00 00:00:00.000000'),(49,'539','NERVOSINAR 25.000 AMPOLLA 2ML X 1',10.00,1,'0000-00-00 00:00:00.000000'),(50,'3466','NEUROHEIDELG 25.000 AMPOLLA 2ML x 1',5.00,1,'0000-00-00 00:00:00.000000'),(51,'12802','NEUROHEIDELG TRIPACK 25,000 3ML X TRIPACK',30.00,1,'0000-00-00 00:00:00.000000'),(52,'12875','PHESTAL POLVO SUSPENSIÓN 30ML',5.00,1,'0000-00-00 00:00:00.000000'),(53,'3269','PHESTAL POLVO SUSPENSIÓN 60ML',10.00,1,'0000-00-00 00:00:00.000000'),(54,'3268','PHESTAL TABLETAS REC 500MG x 6',5.00,1,'0000-00-00 00:00:00.000000'),(55,'5380','ROFEMED 1 GRAMO IM KIT PACK',15.00,1,'0000-00-00 00:00:00.000000'),(56,'13802','SILDENAFIL CALOX TABLETA 100MG X 2 Sueltas',3.00,1,'0000-00-00 00:00:00.000000'),(57,'3282','SORIFLOX TABLETAS 500MG X 1 (CAJA 50 UNIDADES)',1.00,1,'0000-00-00 00:00:00.000000'),(58,'13721','SUNLEX SOBRES X UNIDAD (CAJA DE 30 SOBRES)',10.00,1,'0000-00-00 00:00:00.000000'),(59,'13710','SUNLEX SUSPENSION ORAL X 200ML',20.00,1,'0000-00-00 00:00:00.000000'),(60,'5392','TUSIVANZ COMPUESTO JARABE X 120ML',10.00,1,'0000-00-00 00:00:00.000000'),(61,'1815','XPANDYL TABLETA 20 MG X 1',5.00,1,'0000-00-00 00:00:00.000000'),(62,'13985','PRONTA1 TABLETA',5.00,1,'0000-00-00 00:00:00.000000'),(63,'13252','HIDRAVIDA SUERO MARACUYA X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(64,'13278','HIDRAVIDA SUERO MORA AZUL X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(65,'13291','HIDRAVIDA SUERO JAMAICA X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(66,'13332','HIDRAVIDA SUERO COCO X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(67,'13341','HIDRAVIDA SUERO FRESA-KIWI X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(68,'13344','HIDRAVIDA SUERO UVA X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(69,'13374','HIDRAVIDA SUERO LIMA-LIMON X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(70,'13768','HIDRAVIDA SUERO FRESA X 625ML (2PACK)',0.50,1,'0000-00-00 00:00:00.000000'),(71,'13215','*DEXKETOPROFENO Y NEUROTROPAS SOL. INY. X TRIPACK',30.00,1,'0000-00-00 00:00:00.000000'),(72,'13095','*PROPINOXATO GOTAS X 20ML',10.00,1,'0000-00-00 00:00:00.000000'),(73,'13222','PULMOKID SOLUCION ORAL X 120ML',10.00,1,'0000-00-00 00:00:00.000000'),(74,'13220','PREDNAKID SOLUCION ORAL X 120ML',10.00,1,'0000-00-00 00:00:00.000000'),(75,'13217','MITIGA TABLETAS RECUBIERTAS X 20',10.00,1,'0000-00-00 00:00:00.000000'),(76,'13195','GICAKID SOLUCION ORAL X 120ML',10.00,1,'0000-00-00 00:00:00.000000'),(77,'13193','BIOXIMA 400MG COMPRIMIDOS X 5',10.00,1,'0000-00-00 00:00:00.000000'),(78,'3237','FLUCOLENE CAPSULAS 150MG X 2',5.00,1,'0000-00-00 00:00:00.000000'),(79,'6309','AMOXIN-DEL SUSPENSIÓN 250',10.00,1,'0000-00-00 00:00:00.000000'),(80,'6303','AMBROXEL X 120 ML',10.00,1,'0000-00-00 00:00:00.000000'),(81,'6332','HEDEL JARABE',10.00,1,'0000-00-00 00:00:00.000000'),(82,'6361','ULCIRNORM X 30',20.00,1,'0000-00-00 00:00:00.000000'),(83,'13588','XL-TRES 3 JARABE',7.00,1,'0000-00-00 00:00:00.000000'),(84,'10540','ACTIMOZ 500MG CAPSULAS X 3',15.00,1,'2026-05-19 21:42:21.897301'),(85,'10537','ACTIMOZ 500MG CAPSULAS X 3 (DUO PACK)',35.00,1,'2026-05-19 21:42:21.907389'),(86,'10535','BIOXIMA 400MG COMPRIMIDOS X 5 (DUO PACK)',35.00,1,'2026-05-19 21:42:21.914731'),(87,'10547','FLEXIGOOD 15MG TABLETAS X 20',10.00,1,'2026-05-19 21:42:21.921078'),(88,'4910','GENOBELLE 21 TABLETAS X 21',10.00,1,'2026-05-19 21:42:21.928926'),(89,'4907','GENOBELLE 21 TABLETAS X 21 (DUO PACK)',25.00,1,'2026-05-19 21:42:21.938172'),(90,'10544','GESELLE 28 COMPRIMIDOS X 28',10.00,1,'2026-05-19 21:42:21.947635'),(91,'13570','MITIGA TABLETAS RECUBIERTAS X 10',10.00,1,'2026-05-19 21:42:21.958381');
/*!40000 ALTER TABLE `productos_bono` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `es_admin` tinyint(1) NOT NULL,
  `activo` tinyint(1) NOT NULL,
  `fecha_registro` datetime(6) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'admin','pbkdf2_sha256$1000000$UFArw9LPHRC1o0QjrBENkq$BvLCXny4zaZP5Ys0cRxCW9azPEd9q5AqDsIClsglH8g=',1,1,'2026-05-20 00:25:29.027727'),(2,'vendedor1','pbkdf2_sha256$1000000$9RpV8nhpIEpe5CnC232E9q$vnjoxwkXkw29xlv1TpylAgmi2TPiliL3PfxX6KQ08Iw=',0,1,'2026-05-20 00:25:29.291312');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-22  1:30:41
-- MySQL dump 10.13  Distrib 8.0.46, for Linux (x86_64)
--
-- Host: localhost    Database: bonos_db
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `registros_bonos`
--

DROP TABLE IF EXISTS `registros_bonos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `registros_bonos` (
  `id_registro` int NOT NULL AUTO_INCREMENT,
  `correlativo_factura` varchar(50) NOT NULL,
  `serie_factura` varchar(20) NOT NULL,
  `fecha_factura` date NOT NULL,
  `vendedor` varchar(100) NOT NULL,
  `producto_id` int NOT NULL,
  `descripcion_producto` longtext NOT NULL,
  `cantidad` int NOT NULL,
  `monto_bono_unitario` decimal(10,2) NOT NULL,
  `monto_total_bono` decimal(12,2) NOT NULL,
  `fecha_procesamiento` datetime(6) NOT NULL,
  `archivo_origen_imagen` varchar(255) NOT NULL,
  `archivo_origen_pdf` varchar(255) NOT NULL,
  PRIMARY KEY (`id_registro`),
  UNIQUE KEY `registros_bonos_correlativo_factura_producto_id_5f160c4a_uniq` (`correlativo_factura`,`producto_id`),
  KEY `registros_bonos_producto_id_910b1400_fk_productos` (`producto_id`),
  KEY `registros_bonos_correlativo_factura_1a1bfd7c` (`correlativo_factura`),
  CONSTRAINT `registros_bonos_producto_id_910b1400_fk_productos` FOREIGN KEY (`producto_id`) REFERENCES `productos_bono` (`id_producto`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-22  1:30:41

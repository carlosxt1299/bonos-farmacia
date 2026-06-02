#!/usr/bin/env python
import os
import sys
import django
import pymysql

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'settings')
sys.path.insert(0, '/app')

import pymysql
pymysql.install_as_MySQLdb()

from django.conf import settings
from django.contrib.auth.hashers import make_password

if not settings.configured:
    settings.configure(
        DEBUG=True,
        DATABASES={
            'default': {
                'ENGINE': 'django.db.backends.mysql',
                'NAME': os.getenv('DB_NAME', 'bonos_db'),
                'USER': os.getenv('DB_USER', 'user'),
                'PASSWORD': os.getenv('DB_PASSWORD', 'password'),
                'HOST': os.getenv('DB_HOST', 'localhost'),
                'PORT': int(os.getenv('DB_PORT', '3306')),
            }
        },
        INSTALLED_APPS=['django.contrib.contenttypes', 'django.contrib.auth', 'src.models'],
        USE_TZ=False,
        SECRET_KEY='secret-key'
    )

django.setup()

from src.models.models import Usuario

# Crear usuario admin si no existe
try:
    user = Usuario.objects.get(username='admin')
    print(f"✓ Usuario 'admin' ya existe")
except Usuario.DoesNotExist:
    usuario = Usuario(
        username='admin',
        password='admin123',  # Se hasheará automáticamente
        es_admin=True,
        activo=True
    )
    usuario.save()
    print(f"✓ Usuario 'admin' creado exitosamente")
    print(f"  Usuario: admin")
    print(f"  Contraseña: admin123")

# Listar todos los usuarios
print("\n--- Usuarios en la BD ---")
usuarios = Usuario.objects.all().values('username', 'es_admin', 'activo')
for u in usuarios:
    admin_badge = "👤 ADMIN" if u['es_admin'] else "👥 USUARIO"
    activo_badge = "✓" if u['activo'] else "✗"
    print(f"{activo_badge} {u['username']} - {admin_badge}")

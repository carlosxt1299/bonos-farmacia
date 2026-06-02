import os
import django
from django.conf import settings

def setup_django():
    if not settings.configured:
        import pymysql
        pymysql.install_as_MySQLdb()
        settings.configure(
            DEBUG=True,
            DATABASES={
                'default': {
                    'ENGINE': 'django.db.backends.mysql',
                    'NAME': os.getenv('DB_NAME', 'bonos_db'),
                    'USER': os.getenv('DB_USER', 'user'),
                    'PASSWORD': os.getenv('DB_PASSWORD', 'password'),
                    'HOST': os.getenv('DB_HOST', 'localhost'),
                    'PORT': os.getenv('DB_PORT', '3306'),
                }
            },
            INSTALLED_APPS=['django.contrib.contenttypes', 'django.contrib.auth', 'src.models'],
            USE_TZ=False,
            SECRET_KEY='secret-key'
        )
        django.setup()

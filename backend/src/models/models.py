from django.db import models
from django.contrib.auth.hashers import make_password

class Usuario(models.Model):
    username = models.CharField(max_length=50, unique=True)
    password = models.CharField(max_length=255)
    es_admin = models.BooleanField(default=False)
    activo = models.BooleanField(default=True)
    fecha_registro = models.DateTimeField(auto_now_add=True)
    class Meta: db_table = 'usuarios'
    def save(self, *args, **kwargs):
        if self.pk is None or not self.password.startswith('pbkdf2_sha256$'):
            self.password = make_password(self.password)
        super().save(*args, **kwargs)

class ProductoBono(models.Model):
    id_producto = models.AutoField(primary_key=True)
    codigo = models.CharField(max_length=20, unique=True, db_index=True)
    descripcion = models.TextField()
    bono = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    activo = models.BooleanField(default=True)
    fecha_actualizacion = models.DateTimeField(auto_now=True)
    class Meta: db_table = 'productos_bono'

class RegistroBono(models.Model):
    id_registro = models.AutoField(primary_key=True)
    correlativo_factura = models.CharField(max_length=50, db_index=True)
    serie_factura = models.CharField(max_length=20)
    fecha_factura = models.DateField()
    vendedor = models.CharField(max_length=100)
    producto = models.ForeignKey(ProductoBono, on_delete=models.PROTECT, related_name='registros')
    descripcion_producto = models.TextField()
    cantidad = models.IntegerField(default=1)
    monto_bono_unitario = models.DecimalField(max_digits=10, decimal_places=2)
    monto_total_bono = models.DecimalField(max_digits=12, decimal_places=2)
    fecha_procesamiento = models.DateTimeField(auto_now_add=True)
    archivo_origen_imagen = models.CharField(max_length=255)
    archivo_origen_pdf = models.CharField(max_length=255)
    class Meta: 
        db_table = 'registros_bonos'
        unique_together = [['correlativo_factura', 'producto']]

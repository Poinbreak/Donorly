from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, OTPVerification

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ['phone_number', 'username', 'email', 'blood_group', 'availability_status', 'hemoglobin_points', 'is_mobile_verified']
    fieldsets = UserAdmin.fieldsets + (
        ('Custom Fields', {'fields': ('phone_number', 'blood_group', 'availability_status', 'hemoglobin_points', 'is_mobile_verified')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Custom Fields', {'fields': ('phone_number', 'blood_group', 'availability_status')}),
    )

admin.site.register(User, CustomUserAdmin)
admin.site.register(OTPVerification)

from django.contrib import admin
from .models import Donation

@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = ('donor', 'recipient_name', 'blood_group', 'status', 'donation_date')
    list_filter = ('status', 'blood_group', 'donation_date')
    search_fields = ('donor__username', 'recipient_name', 'hospital_name')

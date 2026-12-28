
from rest_framework import viewsets
from .models import BlogPost
from .serializers import BlogPostSerializer

class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ReadOnlyModelViewSet kullanarak sadece GET (Listeleme ve Detay) isteklerine açıyoruz.
    Çünkü blog yazılarını sadece admin panelinden eklenir, frontend sadece okuyacak.
    """
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    lookup_field = 'slug' # ID yerine URL'de güzel görünen slug ile eşleşsin (blogs-details için)
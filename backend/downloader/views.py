from rest_framework.decorators import api_view
from rest_framework.response import Response
import yt_dlp

def get_format_desc(f):
    """Compute a descriptive format string if format_note is missing or poor."""
    if f.get('format_note') and f.get('format_note') != 'unknown':
        return f.get('format_note')
    
    if f.get('vcodec') == 'none':
        abr = f.get('abr') or '??'
        return f"Audio Only ({abr}kbps)"
    elif f.get('acodec') == 'none':
        height = f.get('height') or '??'
        return f"{height}p Video Only"
    else:
        height = f.get('height') or '??'
        return f"{height}p"

@api_view(['POST'])
def download_view(request):
    url = request.data.get('url')
    if not url:
        return Response({"error": "URL is required"}, status=400)

    try:
        ydl_opts = {
            'quiet': True,
            'no_warnings': True,
            'skip_download': True,
            'get-filesize-estimate': True,  # Added to estimate filesize if unavailable
        }

        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=False)

        formats = info.get('formats', [])
        
        muxed = [f for f in formats if f.get('vcodec') != 'none' and f.get('acodec') != 'none' and f.get('url')]
        video_only = [f for f in formats if f.get('vcodec') != 'none' and f.get('acodec') == 'none' and f.get('url')]
        audio_only = [f for f in formats if f.get('vcodec') == 'none' and f.get('acodec') != 'none' and f.get('url')]
        
        muxed = sorted(muxed, key=lambda f: (f.get('height') or 0, f.get('tbr') or 0), reverse=True)
        video_only = sorted(video_only, key=lambda f: (f.get('height') or 0, f.get('tbr') or 0), reverse=True)
        audio_only = sorted(audio_only, key=lambda f: f.get('abr') or 0, reverse=True)
        
        download_links = []
        for category in (muxed, video_only, audio_only):
            if category:
                f = category[0]
                download_links.append({
                    "format": get_format_desc(f),
                    "ext": f.get("ext"),
                    "filesize": f.get("filesize") if f.get("filesize") else None,  # Keep as None if unavailable
                    "url": f.get("url"),
                })

        return Response({
            "title": info.get('title'),
            "duration": info.get('duration'),
            "thumbnail": info.get('thumbnail') or "https://via.placeholder.com/400x225?text=No+Thumbnail",
            "download_links": download_links
        })

    except Exception as e:
        return Response({"error": str(e)}, status=500)
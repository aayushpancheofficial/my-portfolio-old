import React, { useState, useEffect, useRef } from 'react';

const LASTFM_USERNAME = "aayushpanche"; 
const LASTFM_API_KEY = "71422aa8a9b819d17782285ece2fbe5d"; 

function SpotifyWidget() {
  const [trackName, setTrackName] = useState("Connect Spotify");
  const [artistName, setArtistName] = useState("");
  const [isNowPlaying, setIsNowPlaying] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [trackUrl, setTrackUrl] = useState(null);
  const audioRef = useRef(null);

  useEffect(() => {
    let intervalId;

    const fetchSpotifyTracks = async () => {
      try {
        const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${LASTFM_USERNAME}&api_key=${LASTFM_API_KEY}&format=json&limit=1`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Last.fm fetch failed");
        
        const data = await response.json();
        const tracks = data?.recenttracks?.track;
        if (!tracks || tracks.length === 0) {
          setTrackName("Spotify Idle");
          return;
        }

        const track = tracks[0];
        const songName = track.name;
        const artist = track.artist['#text'];
        const urlTrack = track.url;
        const playing = track['@attr'] && track['@attr'].nowplaying === 'true';

        setTrackName(songName);
        setArtistName(artist);
        setTrackUrl(urlTrack);
        setIsNowPlaying(playing);

        // Fetch Preview
        try {
          const itunesUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(songName + " " + artist)}&entity=song&limit=1`;
          let itunesRes = await fetch(itunesUrl);
          if (!itunesRes.ok) itunesRes = await fetch('https://corsproxy.io/?' + encodeURIComponent(itunesUrl));
          const itunesData = await itunesRes.json();
          if (itunesData.results?.length > 0) {
            setPreviewUrl(itunesData.results[0].previewUrl);
          } else {
            setPreviewUrl(null);
          }
        } catch (e) { setPreviewUrl(null); }

      } catch (error) {
        console.error("Last.fm Fetch Error:", error);
      }
    };

    fetchSpotifyTracks();
    intervalId = setInterval(fetchSpotifyTracks, 15000);

    return () => clearInterval(intervalId);
  }, []);

  const handlePlayPreview = (e) => {
    e.stopPropagation();
    if (!previewUrl) return;

    if (audioRef.current) {
      if (isPlayingPreview) {
        audioRef.current.pause();
        setIsPlayingPreview(false);
      } else {
        audioRef.current.src = previewUrl;
        audioRef.current.play().then(() => {
          setIsPlayingPreview(true);
        }).catch(err => {
          console.error("Playback failed:", err);
          setIsPlayingPreview(false);
        });
        
        audioRef.current.onended = () => {
          setIsPlayingPreview(false);
        };
      }
    } else {
      const audio = new Audio(previewUrl);
      audioRef.current = audio;
      audio.play().then(() => {
        setIsPlayingPreview(true);
      }).catch(err => {
        console.error("Playback failed:", err);
        setIsPlayingPreview(false);
      });
      audio.onended = () => {
        setIsPlayingPreview(false);
      };
    }
  };

  const handleCardClick = () => {
    if (trackUrl) {
      window.open(trackUrl, '_blank');
    } else {
      window.open(`https://www.last.fm/user/${LASTFM_USERNAME}`, '_blank');
    }
  };

  return (
    <div id="music-card-widget" className="spotify-mini-card" style={{cursor: 'pointer'}} onClick={handleCardClick}>
      <i className="ph-fill ph-spotify-logo" onClick={(e) => { e.stopPropagation(); window.open(`https://www.last.fm/user/${LASTFM_USERNAME}`, '_blank');}}></i>
      <div className="spotify-content">
        <span className="spotify-label">{isNowPlaying ? "Now Playing —" : "Last Played —"}</span>
        <span id="track-name">{trackName}</span>
        {artistName && <span id="track-artist-container" dangerouslySetInnerHTML={{__html: ` &bull; ${artistName}`}}></span>}
      </div>
      <div className="spotify-visuals">
        <div className="waveform" id="spotify-waveform" style={{display: isNowPlaying ? 'flex' : 'none'}}>
          <span></span><span></span><span></span><span></span>
        </div>
        {previewUrl && (
          <i 
            id="spotify-play-btn" 
            className={isPlayingPreview ? "ph-fill ph-pause-circle" : "ph-fill ph-play-circle"}
            onClick={handlePlayPreview}
            title={isPlayingPreview ? "Pause preview" : "Listen to preview"}
          ></i>
        )}
      </div>
    </div>
  );
}

export default SpotifyWidget;

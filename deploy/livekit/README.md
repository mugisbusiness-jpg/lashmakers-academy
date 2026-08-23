# Self-hosted LiveKit

For production, use LiveKit's official VM configuration generator rather than blindly deploying the sample compose file.

Official flow:
1. Own a domain such as `live.academy.example.com` plus a TURN domain.
2. Run the LiveKit config generator locally:
   `docker pull livekit/generate`
   `docker run --rm -it -v$PWD:/output livekit/generate`
3. Deploy the generated files to an Ubuntu/Amazon Linux VM.
4. Open the required firewall ports:
   - 80/TCP
   - 443/TCP
   - 7881/TCP
   - 3478/UDP
   - 50000-60000/UDP
5. Put the resulting `wss://...` URL, API key and secret into Academy Admin → Settings or environment variables.

The included `livekit.yaml.example` is a reference only. Production WebRTC/TURN networking is environment-dependent.

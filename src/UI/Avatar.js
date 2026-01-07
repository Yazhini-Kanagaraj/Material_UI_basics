import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function ImageAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar alt="Remy Sharp" src="https://i.scdn.co/image/ab67616d0000b273e8781da15d2972325bdc74dd"/>
      <Avatar alt="Travis Howard" src="https://i.scdn.co/image/ab67616d0000b273e8781da15d2972325bdc74dd"/>
      <Avatar alt="Cindy Baker" src="https://i.scdn.co/image/ab67616d0000b273e8781da15d2972325bdc74dd"/>
    </Stack>
  );
}

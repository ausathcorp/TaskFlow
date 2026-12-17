import Card from '@mui/material/Card'

export default function AppCard({ children, sx=[], ...props }){
  return(
    <Card
      elevation={0}
      sx={[
        {
          p: 0,
          borderRadius: 3
        },
        ...(Array.isArray(sx) ? sx : [sx])
      ]}
      {...props}
      >
      {children}
    </Card>
  )
}
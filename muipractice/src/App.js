import React, { useState } from 'react';
import { 
  Button, 
  TextField, 
  Checkbox, 
  AppBar, 
  Toolbar, 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle 
} from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';

function MyButton() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      {/* App Bar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            MyApp
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Input & Checkbox */}
      <div style={{ padding: '20px' }}>
        <TextField 
          label="Enter your name" 
          variant="outlined" 
          fullWidth 
          margin="normal" 
        />
        <FormControlLabel
          control={<Checkbox name="checkedA" />}
          label="Accept terms and conditions"
        />
        <br />
        <Button variant="contained" color="primary">
          Click Me
        </Button>
      </div>

      {/* Card */}
      <Card>
        <CardContent>
          <Typography variant="h5" component="div">
            CardTitle
          </Typography>
          <Typography variant="body2" color="text.secondary">
            This is some card content.
          </Typography>
        </CardContent>
      </Card>

      {/* Grid Layout */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <div style={{ backgroundColor: 'lightblue', height: '100px' }}>Item 1</div>
        </Grid>
        <Grid item xs={12} sm={6}>
          <div style={{ backgroundColor: 'lightgreen', height: '100px' }}>Item 2</div>
        </Grid>
      </Grid>

      {/* Dialog */}
      <div>
        <Button variant="outlined" onClick={handleClickOpen}>
          Open Dialog
        </Button>
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{"Use Google's location service?"}</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Let Google help apps determine location.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="primary">
              Disagree
            </Button>
            <Button onClick={handleClose} color="primary" autoFocus>
              Agree
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </div>
  );
}

export default MyButton;

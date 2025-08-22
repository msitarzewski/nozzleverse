; Sample G-code for a simple 20mm cube
; Generated for VR 3D Printer Monitor testing
; Print time: ~30 minutes
; Filament used: ~2g

G28 ; Home all axes
G1 Z15.0 F6000 ; Move the platform down 15mm
G92 E0 ; Reset extruder position
G1 F200 E3 ; Extrude 3mm of filament
G92 E0 ; Reset extruder position
G1 F6000

; Layer 1
G1 Z0.3 F3000 ; Move to first layer height
G1 X10 Y10 F3000 ; Move to start position
G1 E0 F1800 ; Reset extruder
G1 X30 Y10 E1.2 F1500 ; Extrude line
G1 X30 Y30 E2.4 F1500 ; Extrude line
G1 X10 Y30 E3.6 F1500 ; Extrude line
G1 X10 Y10 E4.8 F1500 ; Extrude line

; Layer 2
G1 Z0.6 F3000 ; Move to second layer height
G1 X10 Y10 E4.8 F3000 ; Move to start position
G1 X30 Y10 E6.0 F1500 ; Extrude line
G1 X30 Y30 E7.2 F1500 ; Extrude line
G1 X10 Y30 E8.4 F1500 ; Extrude line
G1 X10 Y10 E9.6 F1500 ; Extrude line

; Layer 3
G1 Z0.9 F3000 ; Move to third layer height
G1 X10 Y10 E9.6 F3000 ; Move to start position
G1 X30 Y10 E10.8 F1500 ; Extrude line
G1 X30 Y30 E12.0 F1500 ; Extrude line
G1 X10 Y30 E13.2 F1500 ; Extrude line
G1 X10 Y10 E14.4 F1500 ; Extrude line

; End of print
G91 ; Relative positioning
G1 E-1 F300 ; Retract filament
G1 Z+0.5 E-5 X-20 Y-20 F6000 ; Move nozzle away from print
G28 X0 ; Home X axis
G90 ; Absolute positioning
M84 ; Disable steppers
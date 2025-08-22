; Sample G-code for a simplified 3DBenchy-style test print
; Generated for VR 3D Printer Monitor testing
; This is a simplified version for demonstration purposes

G28 ; Home all axes
G1 Z15.0 F6000 ; Move platform down
G92 E0 ; Reset extruder
G1 F200 E3 ; Prime extruder
G92 E0 ; Reset extruder position
G1 F6000

; Hull layer 1
G1 Z0.2 F3000
G1 X20 Y20 F3000
G1 E0 F1800
G1 X60 Y20 E2.0 F1500 ; Front edge
G1 X60 Y50 E3.5 F1500 ; Right edge
G1 X20 Y50 E5.0 F1500 ; Back edge
G1 X20 Y20 E6.5 F1500 ; Left edge

; Hull layer 2
G1 Z0.4 F3000
G1 X20 Y20 E6.5 F3000
G1 X60 Y20 E8.5 F1500
G1 X60 Y50 E10.0 F1500
G1 X20 Y50 E11.5 F1500
G1 X20 Y20 E13.0 F1500

; Cabin start - layer 3
G1 Z0.6 F3000
G1 X30 Y25 E13.0 F3000 ; Move to cabin start
G1 X50 Y25 E14.0 F1500 ; Cabin front
G1 X50 Y40 E15.0 F1500 ; Cabin right
G1 X30 Y40 E16.0 F1500 ; Cabin back
G1 X30 Y25 E17.0 F1500 ; Cabin left

; Cabin layer 4
G1 Z0.8 F3000
G1 X30 Y25 E17.0 F3000
G1 X50 Y25 E18.0 F1500
G1 X50 Y40 E19.0 F1500
G1 X30 Y40 E20.0 F1500
G1 X30 Y25 E21.0 F1500

; Smokestack - layer 5
G1 Z1.0 F3000
G1 X35 Y30 E21.0 F3000 ; Move to smokestack
G1 X45 Y30 E21.5 F1500 ; Stack front
G1 X45 Y35 E22.0 F1500 ; Stack right
G1 X35 Y35 E22.5 F1500 ; Stack back
G1 X35 Y30 E23.0 F1500 ; Stack left

; Smokestack layer 6
G1 Z1.2 F3000
G1 X35 Y30 E23.0 F3000
G1 X45 Y30 E23.5 F1500
G1 X45 Y35 E24.0 F1500
G1 X35 Y35 E24.5 F1500
G1 X35 Y30 E25.0 F1500

; End sequence
G91 ; Relative positioning
G1 E-1 F300 ; Retract
G1 Z+10 E-5 X-20 Y-20 F6000 ; Move away
G28 X0 Y0 ; Home XY
G90 ; Absolute positioning
M84 ; Disable steppers
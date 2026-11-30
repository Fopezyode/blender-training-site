window.BLENDER_CURRICULUM = [
  {
    id: "ui-navigation",
    number: "01",
    level: "Beginner",
    duration: "35 min",
    title: "Interface & 3D Viewport Navigation",
    subtitle: "Master Blender's non-overlapping workspace layout, editors, and effortless 3D camera orbiting.",
    overview: "Before touching a single polygon, fluency in navigating 3D space makes everything 10x faster. Blender uses a flexible grid of Editors (3D Viewport, Outliner, Properties, Timeline) grouped into Workspaces at the top bar.",
    videos: [
      {
        id: "B0J27sf9N1Y",
        title: "Beginner Blender 4.0 Tutorial — Part 1: Interface & Setup",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "ILqOWe3zAbk",
        title: "Viewport Navigation — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      },
      {
        id: "8XyIYRW_2xk",
        title: "Interface Overview — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      }
    ],
    keyConcepts: [
      {
        title: "The 4 Core Editors",
        detail: "3D Viewport (center canvas), Outliner (top-right scene hierarchy), Properties (bottom-right modifiers, materials & render settings), and Timeline (bottom playback)."
      },
      {
        title: "Orbit, Pan, Zoom",
        detail: "Middle Mouse Button (MMB) orbits; Shift + MMB pans; Scroll Wheel or Ctrl + MMB zooms smoothly toward the focus point."
      },
      {
        title: "Axis & Pie Views",
        detail: "Press ~ (tilde) for the View Pie Menu, or Numpad 1 (Front), 3 (Right), 7 (Top), 5 (Perspective/Ortho toggle), and Numpad . (Frame Selected)."
      },
      {
        title: "T & N Sidebars",
        detail: "Press T to toggle the left Toolbar and N to toggle the right Sidebar (Transform coordinates, Item dimensions, View clip settings)."
      }
    ],
    exercise: {
      title: "Practice Drill: Zero-Click Navigation",
      steps: [
        "Open Blender (or use the Interactive 3D Lab below) and select the default Cube.",
        "Orbit around it with Middle Mouse, then pan off-center with Shift + Middle Mouse.",
        "Press Numpad . (or click 'Frame' in the Lab) to snap the camera back onto the Cube.",
        "Toggle the right Properties sidebar with N and switch between Top, Front, and Right views."
      ]
    },
    proTip: "Enable 'Orbit Around Selection' and 'Zoom to Mouse Position' in Edit > Preferences > Navigation — it prevents getting lost inside large scenes.",
    quiz: {
      question: "Which shortcut frames the currently selected object in the center of the 3D Viewport?",
      options: [
        "Numpad . (Period)",
        "Ctrl + A",
        "Shift + Z",
        "Alt + G"
      ],
      answerIndex: 0,
      explanation: "Numpad . (Period) centers and zooms the viewport camera directly onto your active selection."
    }
  },
  {
    id: "object-transforms",
    number: "02",
    level: "Beginner",
    duration: "40 min",
    title: "Object Mode, Transforms & Collections",
    subtitle: "Move, rotate, scale with precision axis locks, manage the 3D Cursor, and organize scenes cleanly.",
    overview: "In Object Mode you arrange whole objects in your scene. Blender's modal transform hotkeys (G, R, S) combined with axis locks (X, Y, Z) let you position geometry cleanly without hunting for tiny gizmo arrows.",
    videos: [
      {
        id: "hTL6AKR8YDs",
        title: "Select & Transform — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      },
      {
        id: "JSAobQPRLwc",
        title: "Add & Delete — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      },
      {
        id: "u_yIGGhubZs",
        title: "Collections — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      }
    ],
    keyConcepts: [
      {
        title: "G / R / S + Axis Lock",
        detail: "Press G (Grab/Move), R (Rotate), or S (Scale), then tap X, Y, or Z to lock to one axis — or Shift + X/Y/Z to lock to the plane perpendicular to that axis."
      },
      {
        title: "Exact Numeric Input",
        detail: "While transforming (e.g., G then Z), type a number like 2.5 and press Enter to move exactly 2.5 meters along Z."
      },
      {
        title: "Apply Scale (Ctrl + A)",
        detail: "Always run Ctrl + A > Scale after scaling objects in Object Mode before beveling, UV unwrapping, or sculpting so tools behave uniformly."
      },
      {
        title: "Duplicate vs Linked Duplicate",
        detail: "Shift + D creates an independent copy; Alt + D creates a linked instance sharing the same mesh data (edit one, update all)."
      }
    ],
    exercise: {
      title: "Practice Drill: Precision Blockout",
      steps: [
        "Press Shift + A > Mesh > Cylinder to add a column.",
        "Press S then Shift + Z to scale its width without changing height.",
        "Press G then Z then type 1 and Enter to lift it onto the ground plane.",
        "Move it to a new Collection using M > New Collection."
      ]
    },
    proTip: "Lost an object? Press Alt + G (clear location), Alt + R (clear rotation), or Alt + S (clear scale) to reset transforms instantly.",
    quiz: {
      question: "How do you scale an object on the X and Y axes simultaneously while leaving the Z height unchanged?",
      options: [
        "Press S, then press Shift + Z",
        "Press S, then press Z twice",
        "Press Alt + S, then Z",
        "Press Ctrl + S, then X + Y"
      ],
      answerIndex: 0,
      explanation: "Pressing Shift + an axis excludes that axis, locking the transform to the remaining two axes (X and Y)."
    }
  },
  {
    id: "mesh-modeling",
    number: "03",
    level: "Beginner",
    duration: "55 min",
    title: "Mesh Modeling, Edit Mode & Modifiers",
    subtitle: "Shape polygons with Extrude, Inset, Loop Cut, Bevel, and non-destructive Modifiers.",
    overview: "Pressing Tab switches between Object Mode and Edit Mode, unlocking vertices (1), edges (2), and faces (3). Combined with Subdivision Surface and Mirror modifiers, you can model clean hard-surface and organic assets.",
    videos: [
      {
        id: "tBpnKTAc5Eo",
        title: "Beginner Blender 4.0 Tutorial — Part 2: Basic Modelling",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "2qD_tcPMhOs",
        title: "Extrude — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      },
      {
        id: "-pCf3DjsEBg",
        title: "Loop Cut — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      },
      {
        id: "JSvGts95S7A",
        title: "Bevel Tool — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      }
    ],
    keyConcepts: [
      {
        title: "1 / 2 / 3 Selection Modes",
        detail: "In Edit Mode, press 1 for Vertex select, 2 for Edge select, and 3 for Face select. Hold Alt and click an edge to select an entire Edge Loop."
      },
      {
        title: "The Big Four Modeling Tools",
        detail: "E (Extrude faces/edges), I (Inset face), Ctrl + R (Loop Cut + scroll wheel for multiple cuts), and Ctrl + B (Bevel edges + scroll for segments)."
      },
      {
        title: "Non-Destructive Modifiers",
        detail: "Use Mirror, Subdivision Surface (Ctrl + 1/2/3), Bevel, and Solidify in the Modifiers tab (wrench icon) before applying them destructively."
      },
      {
        title: "Proportional Editing (O)",
        detail: "Toggle Proportional Editing with O to smoothly deform nearby vertices — scroll the mouse wheel to adjust the falloff radius."
      }
    ],
    exercise: {
      title: "Practice Drill: Model a Coffee Mug",
      steps: [
        "Start with a Cylinder (Shift + A), enter Edit Mode (Tab), select the top face (3), Inset (I), and Extrude downward (E) to hollow it out.",
        "Add two Loop Cuts (Ctrl + R) on the side wall to define where the handle attaches.",
        "Extrude and curve the handle faces, then add a Subdivision Surface modifier (Ctrl + 2).",
        "Right-click in Object Mode and choose Shade Auto Smooth (or Shade Smooth in 4.1+ with Smooth by Angle)."
      ]
    },
    proTip: "If Extrude gets canceled with Right-Click, the duplicate vertices still exist! Undo (Ctrl + Z) or select all (A) and press M > Merge by Distance.",
    quiz: {
      question: "After canceling an Extrude (E) with Right-Click, what hidden issue can remain if you don't undo?",
      options: [
        "Overlapping duplicate vertices/faces at the same coordinates",
        "The object origin moves to the world center",
        "All modifiers are permanently applied",
        "Normals automatically flip outward"
      ],
      answerIndex: 0,
      explanation: "Right-clicking during E cancels the movement step, not the extrusion creation itself, leaving overlapping geometry behind."
    }
  },
  {
    id: "sculpting",
    number: "04",
    level: "Intermediate",
    duration: "45 min",
    title: "Sculpting & Organic Detailing",
    subtitle: "Push, pull, smooth, and remesh digital clay using Blender's Sculpt Mode brushes.",
    overview: "When box modeling feels too rigid, Sculpt Mode lets you shape organic silhouettes, cloth folds, icing, and characters like digital clay. Pair Voxel Remesher or Multiresolution with dynamic brush controls.",
    videos: [
      {
        id: "AqJx5TJyhes",
        title: "Beginner Blender 4.0 Tutorial — Part 3: Modelling the Icing",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "--GVNZnSROc",
        title: "Beginner Blender 4.0 Tutorial — Part 4: Sculpting",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      }
    ],
    keyConcepts: [
      {
        title: "Brush Size (F) & Strength (Shift + F)",
        detail: "Tap F and move the mouse to resize your brush; tap Shift + F to adjust strength. Hold Ctrl while brushing to invert (carve inward instead of building up)."
      },
      {
        title: "Hold Shift to Smooth",
        detail: "No matter which brush is active, holding Shift temporarily switches to the Smooth brush so you can blend strokes seamlessly."
      },
      {
        title: "Voxel Remesh (R / Ctrl + R)",
        detail: "In Sculpt Mode, press R to visually pick voxel density on your mesh, then Ctrl + R to remesh into uniform quads for clean high-res sculpting."
      },
      {
        title: "Essential Brushes",
        detail: "Grab (G) for big silhouette tweaks, Clay Strips for building form, Crease for sharp folds, and Draw Sharp for crisp panel lines."
      }
    ],
    exercise: {
      title: "Practice Drill: Organic Rock & Icing Drip",
      steps: [
        "Subdivide a cube 4 times (Ctrl + 4) and Apply the Subdivision modifier, then switch to Sculpt Mode.",
        "Use the Grab brush (G) with a large radius (F) to pull out an organic asymmetric silhouette.",
        "Use Clay Strips + Ctrl (carve) to cut layered rock strata, holding Shift to soften transitions.",
        "Set voxel size with R and run Ctrl + R to add finer surface detail."
      ]
    },
    proTip: "Sculpting feels laggy or stretched? Make sure object scale is applied (Ctrl + A > Scale) in Object Mode before remeshing.",
    quiz: {
      question: "Which modifier key temporarily activates the Smooth brush while using any other sculpt brush?",
      options: [
        "Hold Shift",
        "Hold Alt",
        "Hold Tab",
        "Hold Spacebar"
      ],
      answerIndex: 0,
      explanation: "Holding Shift in Sculpt Mode temporarily activates Smooth, allowing rapid blending without switching tools."
    }
  },
  {
    id: "shading-uvs",
    number: "05",
    level: "Intermediate",
    duration: "50 min",
    title: "Materials, Principled BSDF & Shading",
    subtitle: "Build realistic metals, glass, plastics, and procedural textures in the Shader Editor.",
    overview: "Blender 4.x revamped the Principled BSDF shader with energy-conserving Coat, Sheen, Subsurface, and Metallic layers. Learn how procedural Noise, Color Ramps, and Bump nodes bring surfaces to life without image files.",
    videos: [
      {
        id: "fsLO1F5x7yM",
        title: "Beginner Blender 4.0 Tutorial — Part 5: Shading",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "7DNmaR7TKwU",
        title: "Workspaces — Blender Fundamentals",
        author: "Blender Foundation",
        tag: "Official Fundamentals"
      }
    ],
    keyConcepts: [
      {
        title: "Principled BSDF Core Sliders",
        detail: "Base Color sets albedo; Metallic (0 or 1) switches dielectric vs metal; Roughness (0 mirror to 1 chalk) drives specular scatter; IOR controls refraction."
      },
      {
        title: "Procedural Node Chains",
        detail: "Connect Texture Coordinate (Object) > Noise Texture > Color Ramp > Roughness/Bump to break up flat CG perfection with subtle smudges and micro-grain."
      },
      {
        title: "Node Wrangler Add-on",
        detail: "Enable the built-in Node Wrangler add-on in Preferences: Ctrl + T adds Mapping + Texture Coordinate nodes; Ctrl + Shift + Click previews any node output."
      },
      {
        title: "UV Unwrapping (U)",
        detail: "Mark seams in Edit Mode (Ctrl + E > Mark Seam), select all (A), and press U > Unwrap so 2D image textures wrap cleanly with minimal stretching."
      }
    ],
    exercise: {
      title: "Practice Drill: Procedural Brushed Copper",
      steps: [
        "Switch to the Shading workspace and create a new Material on your mesh.",
        "Set Metallic to 1.0 and Base Color to warm copper (#d47a4c).",
        "Add a Noise Texture > Color Ramp > Roughness to vary shininess between 0.15 and 0.45.",
        "Plug the same Noise into a Bump node > Normal (Strength 0.08) and test it in our interactive Shader Lab below!"
      ]
    },
    proTip: "Real-world surfaces almost never have Roughness = 0.0 or Base Color = pure 1.0 white. Keeping Roughness varied (0.15–0.75) immediately adds realism.",
    quiz: {
      question: "With the built-in Node Wrangler add-on enabled, what does Ctrl + T do on a selected texture node?",
      options: [
        "Automatically adds Texture Coordinate and Mapping nodes",
        "Applies the material to all objects in the scene",
        "Bakes the shader into a PNG texture",
        "Converts the shader to Geometry Nodes"
      ],
      answerIndex: 0,
      explanation: "Ctrl + T is one of Node Wrangler's most-used shortcuts, instantly wiring up Texture Coordinate and Mapping nodes."
    }
  },
  {
    id: "geometry-nodes",
    number: "06",
    level: "Intermediate",
    duration: "50 min",
    title: "Geometry Nodes & Procedural Scattering",
    subtitle: "Scatter thousands of instances, randomize scale and rotation, and build parametric tools.",
    overview: "Geometry Nodes transforms Blender into a procedural powerhouse. Instead of placing hundreds of pebbles, sprinkles, or trees by hand, you construct a reusable node graph that distributes, randomizes, and updates live.",
    videos: [
      {
        id: "TLrA6eJOfqk",
        title: "Beginner Blender 4.0 Tutorial — Part 6: Geometry Nodes",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "EWTOy5-e4Ns",
        title: "Beginner Blender 4.0 Tutorial — Part 7: Geometry Nodes (Long Sprinkles)",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      }
    ],
    keyConcepts: [
      {
        title: "Distribute Points on Faces",
        detail: "Converts mesh surface area into points. Switch mode to Poisson Disk to enforce a minimum distance so scattered objects never intersect."
      },
      {
        title: "Instance on Points",
        detail: "Places a target object or Collection onto every distributed point while keeping memory usage tiny through instancing."
      },
      {
        title: "Random Value & Align Euler",
        detail: "Feed Random Value nodes into Scale and Rotation, and use Rotation outputs from Distribute Points to align instances to surface normals."
      },
      {
        title: "Group Input Parameters",
        detail: "Drag sockets onto the Group Input node to expose Density, Seed, or Scale sliders directly in the Modifiers panel."
      }
    ],
    exercise: {
      title: "Practice Drill: Procedural Forest / Sprinkle Scatter",
      steps: [
        "Open the Geometry Nodes workspace and click New on your base mesh.",
        "Add a Join Geometry node so the original base mesh stays visible alongside scattered instances.",
        "Wire Group Input > Distribute Points on Faces (Poisson Disk) > Instance on Points > Join Geometry.",
        "Plug a Random Value (Float) into Scale and Weight Paint a vertex group to mask where objects spawn."
      ]
    },
    proTip: "Check 'Pick Instance' on Instance on Points when plugging in a Collection Info node (with Separate Children + Reset Children enabled) to scatter multiple variations at once.",
    quiz: {
      question: "Which distribution mode in 'Distribute Points on Faces' prevents scattered objects from overlapping each other?",
      options: [
        "Poisson Disk (with Distance Min)",
        "Random Uniform",
        "Grid Snap",
        "Subdivision Merge"
      ],
      answerIndex: 0,
      explanation: "Poisson Disk enforces a minimum spacing radius (Distance Min) between generated points to avoid overlapping instances."
    }
  },
  {
    id: "lighting-rendering",
    number: "07",
    level: "Intermediate",
    duration: "55 min",
    title: "Lighting, Cameras, AgX & Rendering",
    subtitle: "Craft cinematic mood with 3-point lighting, HDRIs, depth of field, Cycles & EEVEE.",
    overview: "Great modeling can look flat under default lighting, while thoughtful lighting makes simple shapes look photographic. Blender 4.x also introduced AgX color management by default for natural highlight rolloff.",
    videos: [
      {
        id: "KO29y5eW61g",
        title: "Beginner Blender 4.0 Tutorial — Part 10: Lighting",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "D2rZljDYGdM",
        title: "Beginner Blender 4.0 Tutorial — Part 8: Rendering!",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "iv9p3x85Ty0",
        title: "Beginner Blender 4.0 Tutorial — Part 9: Layout",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      }
    ],
    keyConcepts: [
      {
        title: "Classic 3-Point Lighting",
        detail: "Key Light (warm main directional shadow-caster), Fill Light (soft cool bounce light at lower energy), and Rim/Back Light (separates silhouette from dark background)."
      },
      {
        title: "Camera Framing (Ctrl + Alt + Numpad 0)",
        detail: "Align your viewport to a great composition, then press Ctrl + Alt + Numpad 0 to snap the active camera to your current view. Toggle 'Camera to View' in N-panel > View."
      },
      {
        title: "Cycles vs EEVEE",
        detail: "Cycles is physically accurate path tracing (best reflections, glass, GI); EEVEE is real-time rasterization (blazing fast previews and stylized/motion work)."
      },
      {
        title: "AgX Color Management",
        detail: "In Render Properties > Color Management, keep View Transform on AgX (Medium High Contrast) so bright lights desaturate naturally like real film."
      }
    ],
    exercise: {
      title: "Practice Drill: Studio Product Shot",
      steps: [
        "Set World Background color low (dark gray) or load an HDRI Environment Texture at low strength.",
        "Add a large warm Area Light at 45° to the side (Key) and a narrow bright Rim Light behind the subject.",
        "Snap the camera with Ctrl + Alt + Numpad 0, set Focal Length to 85mm for flattering portrait perspective, and enable Depth of Field.",
        "Enable OpenImageDenoise in Cycles and press F12 to render."
      ]
    },
    proTip: "Larger Area Lights produce softer, more flattering shadows; shrinking a light's Size creates sharp, dramatic shadows.",
    quiz: {
      question: "What happens when you increase the physical Size of an Area Light while keeping power balanced?",
      options: [
        "Shadows become softer with smoother penumbra falloff",
        "Shadows become razor-sharp and harsh",
        "The camera focal length automatically widens",
        "Cycles switches to wireframe rendering"
      ],
      answerIndex: 0,
      explanation: "Just like a photographer's softbox, a larger light-emitting surface wraps light around edges and softens shadow boundaries."
    }
  },
  {
    id: "animation-compositing",
    number: "08",
    level: "Intermediate",
    duration: "55 min",
    title: "Animation, Graph Editor & Compositing",
    subtitle: "Animate cameras and objects with keyframes, smooth F-curves, post-process glow, and export video.",
    overview: "Bring scenes to life with keyframes, easing curves, and camera rigs. Finish in Blender's built-in Compositor with Glare/Bloom, lens distortion, and color grading before rendering image sequences into final video.",
    videos: [
      {
        id: "4-tCn4-GfM4",
        title: "Beginner Blender 4.0 Tutorial — Part 12: Animation",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "nxrEV-OUTEg",
        title: "Beginner Blender 4.0 Tutorial — Part 11: Compositing",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "fSfFkh2sI4k",
        title: "Beginner Blender 4.0 Tutorial — Part 13: Rendering",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      },
      {
        id: "xkt4HEEgoSE",
        title: "Beginner Blender 4.0 Tutorial — Part 14: Finale!",
        author: "Blender Guru",
        tag: "Blender 4.0 Course"
      }
    ],
    keyConcepts: [
      {
        title: "Inserting Keyframes (I)",
        detail: "Move the playhead to frame 1, press I (or K in Blender 4.1+ menu options) to keyframe Location/Rotation/Scale, move to frame 60, transform, and press I again."
      },
      {
        title: "Graph Editor & Interpolation (T)",
        detail: "Bezier (smooth ease-in/out) is default; press T in the Graph Editor to pick Linear (constant-speed turntables) or Exponential/Bounce."
      },
      {
        title: "Compositor Post-FX",
        detail: "Enable 'Use Nodes' in the Compositing tab. Add a Glare node (Fog Glow) for subtle cinema bloom and a Lens Distortion node (Dispersion 0.005) for realism."
      },
      {
        title: "Render Image Sequence First!",
        detail: "Always render animations as PNG/EXR frames first, then stitch them into MP4 in the Video Sequencer — if Blender crashes at frame 190, you never lose frames 1–189."
      }
    ],
    exercise: {
      title: "Practice Drill: 360° Turntable Animation",
      steps: [
        "Add an Empty at the origin (Shift + A > Empty > Plain Axes) and parent your Camera to it (select Camera, Shift-select Empty, Ctrl + P > Object).",
        "On Frame 1, keyframe the Empty's Z Rotation at 0°; on Frame 120, keyframe Z Rotation at 360°.",
        "Open the Graph Editor, select all keys (A), press T > Linear so the spin never slows down at the seam.",
        "Set End Frame to 119 so frame 119 loops cleanly back to frame 1 without a duplicate frame!"
      ]
    },
    proTip: "For seamless looping animations from 0° to 360°, set your render End Frame to one frame before the final keyframe (e.g., 119 instead of 120) so the first and last frames don't repeat.",
    quiz: {
      question: "Why do experienced Blender artists render animations as PNG/EXR image sequences instead of directly to MP4?",
      options: [
        "So a crash or power cut never destroys previously rendered frames",
        "Because Blender cannot export MP4 video files at all",
        "Because PNG sequences disable lighting calculations",
        "Because MP4 files cannot store audio or color"
      ],
      answerIndex: 0,
      explanation: "Rendering frame-by-frame to PNG or OpenEXR lets you resume from any frame after a crash and re-encode with different compression settings without re-rendering 3D."
    }
  }
];

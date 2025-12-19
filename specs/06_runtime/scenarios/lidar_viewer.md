# Interactive LiDAR Point Cloud Viewer - BDD Scenarios

> Especificação comportamental do visualizador de point clouds.

---

## Feature: Interactive LiDAR Point Cloud Viewer

### Scenario 1: Demo Mode on App Load

```gherkin
Feature: Demo Mode

  Scenario: User loads app and sees Demo Mode
    Given the user navigates to the Structure-OS viewer
    When the application finishes initializing
    Then a spinning demo .ply point cloud should be displayed
    And the UI should show "Demo Mode" indicator
    And the point cloud should auto-rotate smoothly
    And the frame rate should maintain 60fps minimum
```

---

### Scenario 2: User Uploads Point Cloud File

```gherkin
Feature: Point Cloud Upload

  Scenario: User uploads .ply file
    Given the viewer is displaying Demo Mode
    When the user clicks the "Upload" button
    And selects a valid .ply file from their system
    Then a loading indicator should appear
    And the file should be parsed in a Web Worker (non-blocking)
    And the uploaded point cloud should replace the demo model
    And the camera should auto-fit to the new geometry bounds

  Scenario: User uploads .laz file
    Given the viewer is active
    When the user drags and drops a .laz file onto the canvas
    Then the file should be decompressed using las.js or equivalent
    And the point cloud should render with intensity-based coloring
    And the point count should be displayed in the status bar

  Scenario: User uploads invalid file
    Given the viewer is active
    When the user attempts to upload an unsupported file type
    Then an error toast should appear: "Formato não suportado"
    And the current point cloud should remain unchanged
```

---

### Scenario 3: Smart Inspector on Point Click

```gherkin
Feature: Smart Inspector

  Scenario: User clicks a point and sees Smart Inspector
    Given a point cloud is loaded in the viewer
    And the selection tool is active (default)
    When the user clicks on a visible point in 3D space
    Then the clicked point should be highlighted with a glow effect
    And the "Smart Inspector" card should appear near the cursor
    And the card should display:
      | Field              | Value (Mock)                    |
      | Coordinates        | X: 12.345, Y: 67.890, Z: 3.210  |
      | Classification     | Ground (AI Confidence: 94%)     |
      | Material Estimate  | Concrete                        |
      | Nearest Surface    | 0.02m to Wall_A                 |
    And the UI should not cause any frame drops (60fps maintained)

  Scenario: User dismisses Smart Inspector
    Given the Smart Inspector card is visible
    When the user presses Escape or clicks elsewhere
    Then the card should fade out smoothly
    And the point highlight should be removed
```

---

## Non-Functional Constraints

| Constraint | Requirement |
|------------|-------------|
| **Performance** | 60fps minimum during all interactions |
| **Thread Isolation** | UI must NOT block 3D render thread |
| **Geometry Processing** | Must use `useMemo` to prevent re-computation |
| **Canvas Isolation** | 3D Canvas must be isolated to prevent React re-renders |
| **Loading** | File parsing in Web Worker (non-blocking main thread) |

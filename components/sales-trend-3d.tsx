"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
import { motion } from "framer-motion"

export function SalesTrend3D() {
  const containerRef = useRef(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current) return

    // Create scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf5f5da) // Ivory cream background

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000,
    )
    camera.position.set(5, 5, 5)

    // Create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    containerRef.current.appendChild(renderer.domElement)

    // Add orbit controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 10, 7)
    scene.add(directionalLight)

    // Add grid helper
    const gridHelper = new THREE.GridHelper(10, 10, 0x7b021d, 0x7b021d)
    scene.add(gridHelper)

    // Create 3D line for sales trend
    const salesData = [
      { month: "Jan", sales: 4000 },
      { month: "Feb", sales: 3000 },
      { month: "Mar", sales: 5000 },
      { month: "Apr", sales: 4500 },
      { month: "May", sales: 6000 },
      { month: "Jun", sales: 5500 },
      { month: "Jul", sales: 6500 },
      { month: "Aug", sales: 7000 },
      { month: "Sep", sales: 6800 },
      { month: "Oct", sales: 7200 },
      { month: "Nov", sales: 8000 },
      { month: "Dec", sales: 9500 },
    ]

    const maxSales = Math.max(...salesData.map((d) => d.sales))
    const maxHeight = 5
    const spacing = 0.8
    const linePoints = []
    const spheres = []
    const textLabels = []

    // Create line geometry
    salesData.forEach((data, index) => {
      const x = (index - (salesData.length - 1) / 2) * spacing
      const y = (data.sales / maxSales) * maxHeight
      const z = 0

      linePoints.push(new THREE.Vector3(x, y, z))

      // Add sphere at each data point
      const sphereGeometry = new THREE.SphereGeometry(0.15, 16, 16)
      const sphereMaterial = new THREE.MeshPhongMaterial({
        color: 0x7b021d,
        specular: 0xffffff,
        shininess: 100,
      })
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
      sphere.position.set(x, y, z)
      scene.add(sphere)
      spheres.push(sphere)

      // Create text label
      const canvas = document.createElement("canvas")
      const context = canvas.getContext("2d")
      canvas.width = 64
      canvas.height = 64

      if (context) {
        context.fillStyle = "#F5F5DA"
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.font = "16px Arial"
        context.fillStyle = "#7B021D"
        context.textAlign = "center"
        context.fillText(data.month, canvas.width / 2, 20)
        context.fillText(data.sales.toString(), canvas.width / 2, 40)
      }

      const texture = new THREE.CanvasTexture(canvas)
      const labelMaterial = new THREE.SpriteMaterial({ map: texture })
      const label = new THREE.Sprite(labelMaterial)
      label.position.set(x, y + 0.5, z)
      label.scale.set(1, 1, 1)

      scene.add(label)
      textLabels.push(label)
    })

    // Create line
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(linePoints)
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x7b021d, linewidth: 2 })
    const line = new THREE.Line(lineGeometry, lineMaterial)
    scene.add(line)

    // Create tube along the line for better visualization
    const curve = new THREE.CatmullRomCurve3(linePoints)
    const tubeGeometry = new THREE.TubeGeometry(curve, 64, 0.05, 8, false)
    const tubeMaterial = new THREE.MeshPhongMaterial({
      color: 0x7b021d,
      transparent: true,
      opacity: 0.7,
      specular: 0xffffff,
      shininess: 100,
    })
    const tube = new THREE.Mesh(tubeGeometry, tubeMaterial)
    scene.add(tube)

    // Animation function
    let time = 0
    const animate = () => {
      requestAnimationFrame(animate)

      time += 0.01

      // Animate spheres
      spheres.forEach((sphere, index) => {
        sphere.position.y = linePoints[index].y + Math.sin(time + index * 0.5) * 0.1
      })

      controls.update()
      renderer.render(scene, camera)
    }

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return

      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    }

    window.addEventListener("resize", handleResize)

    // Start animation
    animate()
    setLoading(false)

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }

      // Dispose resources
      lineGeometry.dispose()
      lineMaterial.dispose()
      tubeGeometry.dispose()
      tubeMaterial.dispose()

      spheres.forEach((sphere) => {
        sphere.geometry.dispose()
        sphere.material.dispose()
      })

      textLabels.forEach((label) => {
        label.material.map.dispose()
        label.material.dispose()
      })
    }
  }, [])

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-ivory-50 rounded-md">
          <div className="animate-spin h-8 w-8 border-4 border-wine-800 rounded-full border-t-transparent"></div>
        </div>
      )}
      <motion.div
        ref={containerRef}
        className="w-full h-full rounded-md overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      ></motion.div>
    </div>
  )
}

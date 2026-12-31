enum Base:
  case A, T, C, G

final case class Nucleotido(posicion: Int, base: Base)
final case class HebraADN(secuencia: Vector[Nucleotido])

object Complemento:
  def de(base: Base): Base = base match
    case Base.A => Base.T
    case Base.T => Base.A
    case Base.C => Base.G
    case Base.G => Base.C